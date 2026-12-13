// Business details and copy. Replace the sample text before launch.
import { contactInfo } from './contact.config.tsx'

export const site = {
  name: 'لورنزا',
  title: 'سالن زیبایی لورنزا | پوست، مو، ناخن و ابرو',
  description: 'سالن زیبایی لورنزا با خدمات مراقبت از پوست، کوتاهی و رنگ مو، مانیکور و طراحی ابرو، در فضایی آرام و با وقت اختصاصی.',
  ...contactInfo,
}

export const nav = [
  { href: '#home', label: 'خانه' },
  { href: '#about', label: 'درباره ما' },
  { href: '#services', label: 'خدمات' },
  { href: '#courses', label: 'دوره‌ها' },
  { href: '#testimonials', label: 'نظرات' },
]

export const services = [
  { id: 'skin', image: 'skin01.jpg', name: 'مراقبت از پوست', text: 'پاکسازی، آبرسانی و ماساژ صورت، متناسب با نیاز پوست شما.' },
  { id: 'hair', image: 'haircolor.jpg', name: 'آرایش و رنگ مو', text: 'کوتاهی، رنگ و حالت‌دهی که نگهداری از آن آسان است.' },
  { id: 'nails', image: 'nail01.jpg', name: 'ناخن و ابرو', text: 'مانیکور، پدیکور و طراحی ابرو با دقت و ظرافت.' },
]

export const testimonials = [
  { name: 'مشتری نمونه ۱', text: 'فضای سالن آرام بود و پیش از شروع، با حوصله به خواسته‌ام گوش دادند.' },
  { name: 'مشتری نمونه ۲', text: 'پوستم شاداب شد و توضیح‌های مراقبت در خانه بسیار کاربردی بود.' },
  { name: 'مشتری نمونه ۳', text: 'رنگ موهایم دقیقاً همان شد که می‌خواستم. وقت‌شناسی هم عالی بود.' },
  { name: 'مشتری نمونه ۴', text: 'مانیکور تمیز و ماندگار، همراه با برخوردی گرم و محترمانه.' },
]
