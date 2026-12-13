import type { ReactNode } from 'react'
import Footer from './Footer.tsx'
import Header from './Header.tsx'

function PageShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">رفتن به محتوای اصلی</a>
      <div className="page-header"><Header /></div>
      <main id="main" className="page wrap">
        <h1>{title}</h1>
        {children}
      </main>
      <Footer />
    </>
  )
}

export default PageShell
