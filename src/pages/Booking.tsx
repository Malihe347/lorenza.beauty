import { services } from '../content.tsx'
import Field from '../components/Field.tsx'
import PageShell from '../components/PageShell.tsx'
import RequestForm from '../components/RequestForm.tsx'

function Booking() {
  return (
    <PageShell title="رزرو نوبت">
      <RequestForm kind="booking" submit="ثبت درخواست نوبت" success="درخواست شما به سالن رسید. برای تأیید نوبت با شما تماس می‌گیریم.">
        {(errors) => (
          <>
            <Field name="date" label="تاریخ (میلادی)" type="date" error={errors.date} />
            <Field name="time" label="ساعت (۰۹:۰۰ تا ۱۹:۵۹)" type="time" error={errors.time} />
            <Field name="service" label="خدمت" error={errors.service}>
              <option value="" disabled>انتخاب کنید</option>
              {services.map((s) => <option key={s.id}>{s.name}</option>)}
            </Field>
          </>
        )}
      </RequestForm>
    </PageShell>
  )
}

export default Booking
