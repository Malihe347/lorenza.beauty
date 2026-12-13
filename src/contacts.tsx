import { Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { site } from './content.tsx'

const brand = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{children}</svg>
)
const number = (value: string) => value.replace(/[^+\d]/g, '')
const map = site.mapUrl || (site.address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`)

// Only details that are filled in are returned, so there are never dead icons.
export const contacts = [
  { id: 'instagram', label: 'اینستاگرام', value: site.instagram, href: site.instagram, external: true,
    icon: brand(<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></>) },
  { id: 'whatsapp', label: 'واتساپ', value: site.whatsapp, href: `https://wa.me/${number(site.whatsapp).replace(/^\+|^00/, '').replace(/^0/, '98')}`, external: true,
    icon: brand(<><path d="M3 21l1.6-4.6A9 9 0 1 1 8 19.600z" /><path d="M9 8.500c0 4 2.500 6.500 6.500 6.500l-.2-1.800-2-.700-1 1c-1.300-.600-2.200-1.500-2.800-2.800l1-1-.7-2z" /></>) },
  { id: 'phone', label: 'تلفن', value: site.phone, href: `tel:${number(site.phone)}`, external: false, icon: <Phone aria-hidden="true" /> },
  { id: 'email', label: 'ایمیل', value: site.email, href: `mailto:${site.email}`, external: false, icon: <Mail aria-hidden="true" /> },
  { id: 'address', label: 'نشانی', value: site.address, href: map, external: true, icon: <MapPin aria-hidden="true" /> },
].filter((c) => c.value)
