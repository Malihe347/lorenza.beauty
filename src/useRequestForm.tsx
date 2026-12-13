import { useState, type FormEvent } from 'react'
import { schemas, type Kind } from './validation.tsx'

export function useRequestForm(kind: Kind) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const result = schemas[kind].safeParse(data)
    const found: Record<string, string> = {}
    for (const issue of result.error?.issues ?? []) found[String(issue.path[0])] ??= issue.message
    setErrors(found)
    setStatus('idle')
    if (!result.success) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const response = await fetch(`/api/${kind}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!response.ok) throw new Error()
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return { errors, status, onSubmit }
}
