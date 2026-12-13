import { contacts } from '../contacts.tsx'

function ContactLinks({ detailed = false }: { detailed?: boolean }) {
  if (!contacts.length) return null
  return (
    <ul className={detailed ? 'contacts detailed' : 'contacts'}>
      {contacts.map((c) => (
        <li key={c.id}>
          <a href={c.href} aria-label={`${c.label}: ${c.id === 'instagram' ? 'صفحه سالن' : c.value}`} {...(c.external && { target: '_blank', rel: 'noopener noreferrer' })}>
            {c.icon}
            {detailed && <span dir="auto">{c.id === 'instagram' ? c.label : c.value}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default ContactLinks
