// Sample courses and placeholder clips: replace before launch. `preview` is a public video path, e.g. '/videos/brow.mp4'.
// Never put paid lesson videos in public/.
export type Course = {
  id: string
  title: string
  description: string
  curriculum: string[]
  price: number
  duration: string
  preview?: string
}

export const courses: Course[] = [
  { id: 'skincare', preview: '/videos/skincare.mp4', title: 'مبانی مراقبت از پوست', description: 'آشنایی با انواع پوست و روتین روزانه.', curriculum: ['شناخت نوع پوست', 'پاکسازی اصولی', 'آبرسانی و محافظت'], price: 1500000, duration: '۴ ساعت' },
  { id: 'hairstyle', preview: '/videos/hairstyle.mp4', title: 'حالت‌دهی مو در خانه', description: 'سشوار و حالت‌دهی ماندگار با ابزار ساده.', curriculum: ['آماده‌سازی مو', 'سشوار کشیدن', 'موج و حالت'], price: 1800000, duration: '۵ ساعت' },
  { id: 'brow', preview: '/videos/brow.mp4', title: 'طراحی ابرو', description: 'اصول فرم‌دهی ابرو متناسب با چهره.', curriculum: ['تناسب چهره', 'طراحی فرم', 'اصلاح و تکمیل'], price: 2000000, duration: '۶ ساعت' },
]

export const toman = (value: number) => `${value.toLocaleString('fa-IR')} تومان`
