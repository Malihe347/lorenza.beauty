import About from '../components/About.tsx'
import Contact from '../components/Contact.tsx'
import Courses from '../components/Courses.tsx'
import Footer from '../components/Footer.tsx'
import Hero from '../components/Hero.tsx'
import Services from '../components/Services.tsx'
import Testimonials from '../components/Testimonials.tsx'

function Home() {
  return (
    <>
      <a className="skip" href="#main">رفتن به محتوای اصلی</a>
      <p className="topbar">زیبایی خود را شکوفا کنید. سالن زیبایی لورنزا</p>
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Courses />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default Home
