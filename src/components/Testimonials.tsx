import { useState } from 'react'
import { testimonials } from '../content.tsx'

function Testimonials() {
  const [start, setStart] = useState(0)
  const count = testimonials.length
  const move = (step: number) => setStart((i) => (i + step + count) % count)
  const visible = [0, 1, 2].map((n) => testimonials[(start + n) % count])

  return (
        <section id="testimonials" className="testimonials" aria-labelledby="testimonials-title">
          <h2 id="testimonials-title">نظرات مشتریان</h2>
          <div className="slider wrap">
            <button type="button" className="arrow" onClick={() => move(-1)} aria-label="نظر قبلی">›</button>
            <div className="quotes" aria-live="polite">
              {visible.map((t) => (
                <figure key={t.name}>
                  <span className="avatar" aria-hidden="true">✦</span>
                  <blockquote>«{t.text}»</blockquote>
                  <figcaption>{t.name}</figcaption>
                </figure>
              ))}
            </div>
            <button type="button" className="arrow" onClick={() => move(1)} aria-label="نظر بعدی">‹</button>
          </div>
          <div className="dots">
            {testimonials.map((t, i) => (
              <button type="button" key={t.name} onClick={() => setStart(i)} aria-label={`نمایش ${t.name}`} aria-current={i === start} />
            ))}
          </div>
        </section>
  )
}

export default Testimonials
