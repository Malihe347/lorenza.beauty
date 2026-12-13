// Shared by the browser and the server.
import { z } from 'zod'
import { services } from './content.tsx'
import { courses } from './courses.tsx'

const digits = (v: string) => v.replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) % 16)).replace(/[\s-]/g, '')
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Tehran' })

const now = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit' })
const lastDay = () => new Date(Date.now() + 90 * 86_400_000).toLocaleDateString('en-CA', { timeZone: 'Asia/Tehran' })

const customer = {
  name: z.string().trim().min(3, 'نام و نام خانوادگی را کامل وارد کنید.').max(60, 'نام بیش از حد طولانی است.').regex(/^[\p{L}\p{M}\u200c ]+$/u, 'نام فقط می‌تواند شامل حروف باشد.'),
  phone: z.string().transform(digits).pipe(z.string().regex(/^(\+98|0)9\d{9}$/, 'شماره موبایل معتبر وارد کنید (مثل ۰۹۱۲۱۲۳۴۵۶۷).')),
  email: z.string().trim().pipe(z.email('ایمیل معتبر وارد کنید.')),
}

export const schemas = {
  booking: z.object({
    ...customer,
    date: z.iso.date('تاریخ نوبت را انتخاب کنید.').refine((d) => d >= today(), 'تاریخ نباید در گذشته باشد.').refine((d) => d <= lastDay(), 'تاریخ باید حداکثر تا ۹۰ روز آینده باشد.'),
    time: z.string().regex(/^(09|1\d):[0-5]\d$/, 'ساعتی بین ۰۹:۰۰ تا ۱۹:۵۹ انتخاب کنید.'),
    service: z.enum(services.map((s) => s.name), 'خدمت موردنظر را انتخاب کنید.'),
  }).refine((b) => b.date !== today() || b.time > now(), { path: ['time'], message: 'این ساعت گذشته است.' }),
  course: z.object({
    ...customer,
    course: z.enum(courses.map((c) => c.id), 'دوره معتبر نیست.'),
  }),
}

export type Kind = keyof typeof schemas
