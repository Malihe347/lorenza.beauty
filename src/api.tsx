/// <reference types="node" />
import type { IncomingMessage, ServerResponse } from 'node:http'
import { notify } from './notify.tsx'
import { courses, toman } from './courses.tsx'
import { schemas, type Kind } from './validation.tsx'

const labels: Record<string, string> = { name: 'نام', phone: 'تلفن', email: 'ایمیل', date: 'تاریخ', time: 'ساعت', service: 'خدمت', course: 'دوره' }
const hits = new Map<string, number[]>()

export async function handleApi(path: string, req: IncomingMessage, res: ServerResponse) {
  const reply = (status: number) => res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify({ ok: status === 200 }))
  const kind = path.slice('/api/'.length) as Kind
  if (req.method !== 'POST' || !Object.hasOwn(schemas, kind)) return reply(404)
  if (!req.headers['content-type']?.startsWith('application/json')) return reply(415)

  // Behind a reverse proxy set TRUST_PROXY=1, otherwise all visitors share one limit.
  const forwarded = process.env.TRUST_PROXY ? String(req.headers['x-forwarded-for'] ?? '').split(',').pop()?.trim() : ''
  const ip = forwarded || (req.socket.remoteAddress ?? '')

  try {
    let body = ''
    for await (const chunk of req.setEncoding('utf8')) {
      body += chunk
      if (body.length > 5000) return reply(413)
    }
    const result = schemas[kind].safeParse(JSON.parse(body))
    if (!result.success) return reply(400)

    // At most 5 valid requests per address in 10 minutes.
    const recent = (hits.get(ip) ?? []).filter((t) => Date.now() - t < 600_000)
    if (recent.length >= 5) return reply(429)
    hits.set(ip, [...recent, Date.now()])

    const lines = Object.entries(result.data).map(([key, value]) => {
      const course = key === 'course' ? courses.find((c) => c.id === value) : undefined
      return `${labels[key]}: ${course ? `${course.title} (${toman(course.price)})` : value}`
    })
    await notify([kind === 'booking' ? 'درخواست نوبت جدید' : 'درخواست خرید دوره (پرداخت نشده)', ...lines].join('\n'))
    reply(200)
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    reply(502)
  }
}
