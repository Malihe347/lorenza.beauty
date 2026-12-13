import { site } from '../content.tsx'
import ContactLinks from './ContactLinks.tsx'

function Footer() {
  return (
    <footer className="footer">
      <ContactLinks />
      {site.address && <p><bdi>{site.address}</bdi></p>}
      <p>© سالن زیبایی {site.name}</p>
      <a href="#main">بازگشت به بالا</a>
    </footer>
  )
}

export default Footer
