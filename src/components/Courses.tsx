import { useState } from 'react'
import { courses, toman } from '../courses.tsx'

function Courses() {
  const [course, setCourse] = useState(courses[0])

  return (
    <section id="courses" className="courses" aria-labelledby="courses-title">
      <div className="wrap narrow">
        <h2 id="courses-title">دوره‌های آموزشی</h2>
        <div className="tabs">
          {courses.map((c) => (
            <button type="button" key={c.id} aria-pressed={c.id === course.id} onClick={() => setCourse(c)}>{c.title}</button>
          ))}
        </div>
        <article className="course" aria-live="polite">
          {course.preview
            ? <video key={course.id} src={course.preview} controls preload="none" />
            : <p className="video-empty">پیش‌نمایش ویدیو به‌زودی</p>}
          <div>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <h4>سرفصل‌ها</h4>
            <ul>{course.curriculum.map((item) => <li key={item}>{item}</li>)}</ul>
            <p>مدت: {course.duration}<br />قیمت: {toman(course.price)}</p>
            <a className="button gold" href={`/checkout/${course.id}`}>خرید دوره</a>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Courses
