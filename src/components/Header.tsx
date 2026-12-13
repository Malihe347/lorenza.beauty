import { nav, site } from '../content.tsx'

function Header() {
  return (
          <header className="header wrap">
            <a className="brand" href="/"><span aria-hidden="true">✦</span> {site.name}</a>
            <nav aria-label="منوی اصلی">
              {nav.map((item) => <a key={item.href} href={`/${item.href}`}>{item.label}</a>)}
            </nav>
            <a className="button light contact-link" href="/booking">رزرو نوبت</a>
          </header>
  )
}

export default Header
