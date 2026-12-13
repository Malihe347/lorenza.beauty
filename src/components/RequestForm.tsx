import type { ReactNode } from 'react'
import { useRequestForm } from '../useRequestForm.tsx'
import type { Kind } from '../validation.tsx'
import Field from './Field.tsx'

type Props = { kind: Kind; submit: string; success: string; children: (errors: Record<string, string>) => ReactNode }

function RequestForm({ kind, submit, success, children }: Props) {
  const { errors, status, onSubmit } = useRequestForm(kind)
  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <Field name="name" label="نام و نام خانوادگی" autoComplete="name" error={errors.name} />
      <Field name="phone" label="شماره موبایل" type="tel" autoComplete="tel" dir="ltr" error={errors.phone} />
      <Field name="email" label="ایمیل" type="email" autoComplete="email" dir="ltr" error={errors.email} />
      {children(errors)}
      <button type="submit" className="button gold" disabled={status === 'sending'}>{status === 'sending' ? 'در حال ارسال…' : submit}</button>
      <p role="status">
        {status === 'sent' && success}
        {status === 'failed' && 'ارسال انجام نشد. لطفاً دوباره تلاش کنید یا تلفنی تماس بگیرید.'}
      </p>
    </form>
  )
}

export default RequestForm
