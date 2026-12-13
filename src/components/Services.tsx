import { services } from '../content.tsx'

function Services() {
  return (
        <section id="services" className="services" aria-labelledby="services-title">
          <h2 id="services-title">خدمات</h2>
          <div className="cards wrap narrow">
            {services.map((s) => (
              <article key={s.id} id={s.id} className="card">
                <img src={`/images/${s.image}`} width="350" height="440" loading="lazy" alt={`تصویرسازی ${s.name}`} />
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            ))}
          </div>
          <a className="button gold" href="/booking">رزرو نوبت</a>
          <svg className="flourish" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M195 20C150 5 30 10 25 55s70 35 80 20M150 22C135 60 110 150 55 148S30 100 80 100s80 20 60 40" />
            <text x="95" y="62">✦</text>
          </svg>
        </section>
  )
}

export default Services
