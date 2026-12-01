import { khmer, khmerStops } from './khmer.js'

export const preferenceKey = 'reap-local-preferences'
export const defaultPreferences = { language: 'en', currency: 'USD', rate: 4000 }
export function readPreferences(storage) {
  try {
    const value = JSON.parse(storage.getItem(preferenceKey))
    return {
      language: value.language === 'km' ? 'km' : 'en',
      currency: value.currency === 'KHR' ? 'KHR' : 'USD',
      rate: Number.isFinite(value.rate) && value.rate >= 1 && value.rate <= 100000 ? value.rate : defaultPreferences.rate,
    }
  } catch { return defaultPreferences }
}
export function presentation({ language, currency, rate } = defaultPreferences) {
  const km = language === 'km'
  const t = key => km ? (khmer[key] ?? key) : key
  const formatter = new Intl.NumberFormat(km ? 'km-KH' : 'en-US', {
    style: 'currency', currency, currencyDisplay: currency === 'KHR' ? 'code' : 'narrowSymbol',
    minimumFractionDigits: 0, maximumFractionDigits: currency === 'KHR' ? 0 : 2,
  })
  const money = usd => formatter.format(currency === 'KHR' ? usd * rate : usd)
  const stop = item => km && khmerStops[item.id] ? { ...item, ...khmerStops[item.id] } : item
  const duration = minutes => {
    const hours = Math.floor(minutes / 60)
    const rest = minutes % 60
    return [hours && hours + ' ' + t(hours === 1 ? 'hr' : 'hrs'), (rest || !hours) && rest + ' ' + t('min')].filter(Boolean).join(' ')
  }
  const rateNote = currency === 'KHR' ? t('Approximate rate') + ' · 1 USD ≈ ' + rate + ' KHR' : ''
  return { t, money, stop, duration, rateNote, currency, language }
}
