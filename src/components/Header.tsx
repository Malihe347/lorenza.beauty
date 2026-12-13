import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, site } from '../content.tsx'

function Header() {
  const [open, setOpen] = useState(false)

  return (
          <header className="header wrap">
            <a className="brand" href="/"><span aria-hidden="true">✦</span> {site.name}</a>
            <nav id="site-nav" className={open ? 'open' : undefined} aria-label="منوی اصلی">
              {nav.map((item) => <a key={item.href} href={`/${item.href}`} onClick={() => setOpen(false)}>{item.label}</a>)}
            </nav>
            <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'بستن منو' : 'باز کردن منو'} onClick={() => setOpen((value) => !value)}>
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </header>
  )
}

export default Header
