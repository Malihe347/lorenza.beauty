import CallButton from './components/CallButton.tsx'
import { site } from './content.tsx'
import { courses } from './courses.tsx'
import './App.css'
import Booking from './pages/Booking.tsx'
import Checkout from './pages/Checkout.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'

export const routes = [
  { path: '/', title: site.title, description: site.description, page: <Home /> },
  { path: '/booking', title: `رزرو نوبت | ${site.name}`, description: 'درخواست نوبت آنلاین برای خدمات پوست، مو، ناخن و ابرو در سالن زیبایی لورنزا.', page: <Booking /> },
  ...courses.map((c) => ({ path: `/checkout/${c.id}`, title: `خرید دوره ${c.title} | ${site.name}`, description: `ثبت درخواست خرید دوره ${c.title} از سالن زیبایی لورنزا. ${c.description}`, page: <Checkout course={c} /> })),
]

export function getPage(pathname: string) {
  const route = routes.find((r) => r.path === pathname)
  return (
    <>
      {route?.page ?? <NotFound />}
      <CallButton />
    </>
  )
}
