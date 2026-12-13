import Header from './Header.tsx'

function Hero() {
  return (
        <section id="home" className="hero" aria-labelledby="hero-title">
          <Header />
          <div className="hero-body wrap">
            <div className="hero-text">
              <h2 id="hero-title"><span className="hero-line">زیبایی یعنی خودت باشی,</span><span className="hero-line">در هر سن و هر فصل از زندگی.</span></h2>
              <a className="button light" href="/booking">رزرو نوبت</a>
            </div>
            <img className="hero-img" src="/images/hero01.png" width="500" height="600" fetchPriority="high" alt="تصویرسازی از بانویی با موهای بلند" />
            <svg className="seal" viewBox="0 0 120 120" aria-hidden="true">
              <path id="ring" fill="none" d="M60 14a46 46 0 1 1-.1 0" />
              <text><textPath href="#ring">زیبایی یعنی خودت باشی,در هر سن و هر فصل از زندگی.</textPath></text>
              <text className="star" x="60" y="70">✦</text>
            </svg>
          </div>
          <svg className="curve" viewBox="0 0 1000 140" preserveAspectRatio="none" aria-hidden="true">
            <path className="gold" d="M0 0Q500 230 1000 0V140H0z" />
            <path className="cream" d="M0 48Q500 200 1000 48V140H0z" />
          </svg>
        </section>
  )
}

export default Hero
