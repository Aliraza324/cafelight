export const PHONE = '8260 3991'
export const TEL = 'tel:+6582603991'
export const EMAIL = 'lighthouse.koreancafe@gmail.com'
export const CALENDLY = 'https://calendly.com/lighthouse-koreancafe/reservation'
export const MENU_PDF = 'https://drive.google.com/file/d/1DqEpliT0eivM_NmkOFz42jxrKDA1EYXf/view?usp=sharing'
export const MAP =
  'https://www.google.com/maps/search/?api=1&query=Cafe+LightHouse+77+Indus+Road+%2301-525+Singapore+160077'
export const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/cafelighthouse.sg'],
  ['Facebook', 'https://www.facebook.com/cafelighthouse.sg'],
  ['TikTok', 'https://www.tiktok.com/@cafelighthouse'],
]
export const whatsapp = (text) => `https://wa.me/6582603991?text=${encodeURIComponent(text)}`
export const money = (n) => `$${n.toFixed(2)}`

// Always Singapore's time, wherever the visitor is.
export function singaporeNow(date = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Singapore',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(date)
      .map(({ type, value }) => [type, value]),
  )
  return { iso: `${p.year}-${p.month}-${p.day}`, mins: Number(p.hour) * 60 + Number(p.minute) }
}

export function addDays(iso, n) {
  const d = new Date(`${iso}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

export const formatDay = (iso, options) =>
  new Intl.DateTimeFormat('en-SG', { ...options, timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`))

// Lunch 11am to 3pm, dinner 5pm to 10pm, every day of the year.
export function openStatus({ mins }) {
  if (mins < 660) return { open: false, text: 'Opens today at 11am' }
  if (mins < 900) return { open: true, text: 'Open now, lunch until 3pm' }
  if (mins < 1020) return { open: false, text: 'Kitchen break, back at 5pm' }
  if (mins < 1320) return { open: true, text: 'Open now, dinner until 10pm' }
  return { open: false, text: 'Closed now, opens tomorrow at 11am' }
}
