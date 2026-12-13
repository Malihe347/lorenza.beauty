import ContactLinks from './ContactLinks.tsx'

function Contact() {
  return (
        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="contact-text">
            <h3 id="contact-title">وقت خود را رزرو کنید</h3>
            <p>برای هماهنگی، درخواست نوبت خود را ثبت کنید.</p>
            <address><ContactLinks detailed /></address>
            <a className="button light" href="/booking">رزرو نوبت</a>
          </div>
          <img src="/images/reception01.jpg" width="640" height="480" loading="lazy" alt="تصویرسازی از قفسه محصولات سالن" />
        </section>
  )
}

export default Contact
