import PageShell from '../components/PageShell.tsx'
import RequestForm from '../components/RequestForm.tsx'
import { toman, type Course } from '../courses.tsx'

// No payment gateway is configured: this sends an order request and grants no access.
function Checkout({ course }: { course: Course }) {
  return (
    <PageShell title="ثبت درخواست خرید دوره">
      <p><strong>{course.title}</strong> — {course.duration} — {toman(course.price)}</p>
      <p>پرداخت آنلاین هنوز فعال نیست و مبلغی دریافت نمی‌شود. سالن برای هماهنگی پرداخت با شما تماس می‌گیرد.</p>
      <RequestForm kind="course" submit="ارسال درخواست خرید" success="درخواست خرید شما به سالن رسید.">
        {() => <input type="hidden" name="course" value={course.id} />}
      </RequestForm>
    </PageShell>
  )
}

export default Checkout
