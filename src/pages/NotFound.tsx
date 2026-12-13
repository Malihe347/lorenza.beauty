import PageShell from '../components/PageShell.tsx'

function NotFound() {
  return (
    <PageShell title="صفحه پیدا نشد">
      <p>این نشانی وجود ندارد. یکی از پیوندهای زیر را امتحان کنید.</p>
      <p className="actions">
        <a className="button gold" href="/">صفحه اصلی سالن زیبایی لورنزا</a>
        <a href="/#services">خدمات پوست، مو، ناخن و ابرو</a>
      </p>
    </PageShell>
  )
}

export default NotFound
