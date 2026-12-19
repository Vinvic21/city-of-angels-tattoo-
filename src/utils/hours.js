import { hours, business } from '../data/businessInfo'

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export function formatHour(h) {
  const hh = h % 24
  const suffix = hh < 12 ? 'am' : 'pm'
  const twelve = hh % 12 === 0 ? 12 : hh % 12
  return `${twelve} ${suffix}`
}

export function formatRange(day) {
  return `${formatHour(day.open)} to ${formatHour(day.close)}`
}

// Current day index and minutes since midnight in the shop's time zone.
export function shopNow(date = new Date(), timeZone = business.timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(date)
  const get = (t) => parts.find((p) => p.type === t).value
  return { day: WEEKDAYS.indexOf(get('weekday')), minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export function getStatus(date = new Date()) {
  const { day, minutes } = shopNow(date)
  const today = hours[day]
  if (!today) return { open: false, today: day, label: 'Closed now' }
  if (minutes >= today.open * 60 && minutes < today.close * 60) {
    return { open: true, today: day, label: `Open now, closes ${formatHour(today.close)}` }
  }
  if (minutes < today.open * 60) {
    return { open: false, today: day, label: `Closed now, opens today at ${formatHour(today.open)}` }
  }
  for (let i = 1; i <= 7; i++) {
    const next = hours[(day + i) % 7]
    if (next) {
      const when = i === 1 ? 'tomorrow' : WEEKDAYS[(day + i) % 7]
      return { open: false, today: day, label: `Closed now, opens ${when} at ${formatHour(next.open)}` }
    }
  }
  return { open: false, today: day, label: 'Closed now' }
}
