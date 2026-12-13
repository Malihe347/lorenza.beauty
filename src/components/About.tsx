
function About() {
  return (
        <section id="about" className="about" aria-labelledby="about-title">
          <div className="about-grid wrap narrow">
            <div className="about-img">
              <img className="arch" src="/images/aboutus01.jpg" width="500" height="650" loading="lazy" alt="تصویرسازی از متخصص زیبایی سالن" />
            </div>
            <div>
              <h2 id="about-title">درباره ما</h2>
              <p>در لورنزا باور داریم زیبایی با توجه و آرامش آغاز می‌شود. هر مراجعه با گفت‌وگویی کوتاه درباره خواسته‌های شما شروع می‌شود.</p>
              <p>سپس خدمتی را پیشنهاد می‌کنیم که با پوست، مو و سبک زندگی شما هماهنگ باشد.</p>
              <p>نگاهی به <a href="#skin">خدمات مراقبت از پوست</a> بیندازید.</p>
              <a className="button gold" href="/booking">رزرو نوبت</a>
            </div>
          </div>
        </section>
  )
}

export default About
