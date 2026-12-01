import { clockTime, timeline, totals } from './trip.js'
import { presentation } from './locale.js'

export const estimateNote = 'Sample expenses and activity times. Travel times are unverified estimates. Check routes, opening hours and availability locally.'
export const rowTitle = (row, view) => row.item ? view.stop(row.item).name : view.t(row.kind === 'meal' ? 'Meal break' : 'Transfer · unverified estimate')

export function tripSummary(trip, view = presentation()) {
  const { t, money, stop, duration, rateNote } = view
  const costs = totals(trip)
  const rows = timeline(trip)
  return [
    trip.name.trim() || t('Siem Reap itinerary'),
    `Reap Local · ${trip.travelers} ${t(Number(trip.travelers) === 1 ? 'traveler' : 'travelers')} · ${duration(costs.minutes)}`,
    '',
    ...rows.map(row => `${clockTime(row.start, view.language)}–${clockTime(row.end, view.language)}  ${rowTitle(row, view)}${row.item ? ' · ' + stop(row.item).place : ''}`),
    '',
    t('Estimated expenses'),
    t('Activities') + ' · ' + money(costs.activities),
    t('Meals for the group') + ' · ' + money(costs.mealCost),
    t('Shared transport') + ' · ' + money(costs.transportCost),
    t('Group total') + ' · ' + money(costs.full),
    ...(rateNote ? [rateNote] : []),
    '',
    t(estimateNote),
  ].join('\n')
}
