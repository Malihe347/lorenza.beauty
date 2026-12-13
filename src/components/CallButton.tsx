import { Phone } from 'lucide-react'
import { site } from '../content.tsx'

// Hidden until a real number is set, so visitors never dial a placeholder.
function CallButton() {
  if (!site.phone) return null
  return (
    <a className="call" href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} aria-label="تماس تلفنی با سالن">
      <Phone aria-hidden="true" />
    </a>
  )
}

export default CallButton
