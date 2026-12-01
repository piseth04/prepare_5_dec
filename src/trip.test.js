import { test } from 'node:test'
import assert from 'node:assert/strict'
import { blankTrip, filterExperiences, moveStop, readTrips, totals } from './trip.js'
test('combines interest, budget and time filters', () => {
  assert.deepEqual(filterExperiences('Nature', 25, 4).map(item => item.id), ['lake'])
  assert.deepEqual(filterExperiences('Nature', 20, 4), [])
  assert.deepEqual(filterExperiences('', 0, 1).map(item => item.id), ['artisans'])
})
test('reorders stops and calculates group expenses and duration', () => {
  const ids = ['lake', 'market']
  assert.deepEqual(moveStop(ids, 1, -1), ['market', 'lake'])
  assert.deepEqual(moveStop(ids, 0, -1), ids)
  assert.deepEqual(ids, ['lake', 'market'])
  assert.deepEqual(totals({ ...blankTrip, ids, travelers: 2, transport: 10, meals: 5 }), { activities: 68, minutes: 420, mealCost: 10, transportCost: 10, full: 88 })
})
test('loads saved trips and handles malformed storage', () => {
  const saved = { ...blankTrip, id: 'trip', name: 'Weekend', ids: ['lake'] }
  assert.deepEqual(readTrips({ getItem: () => JSON.stringify([saved]) }), [saved])
  assert.deepEqual(readTrips({ getItem: () => '{' }), [])
  assert.deepEqual(readTrips({ getItem: () => JSON.stringify([null, { ...saved, ids: ['lake','lake','invalid'], travelers: -1 }]) }), [saved])
})

import { recommend, readDraft, writeDraft } from './trip.js'
import { timeline } from './trip.js'
import { tripSummary } from './summary.js'
import { defaultPreferences, preferenceKey, presentation, readPreferences } from './locale.js'
import { experiences } from './trip.js'
test('localizes all twelve destinations and shares Khmer expenses at the selected rate', () => {
  const prefs = { language: 'km', currency: 'KHR', rate: 4100 }
  assert.deepEqual(readPreferences({ getItem: key => key === preferenceKey ? JSON.stringify(prefs) : null }), prefs)
  assert.deepEqual(readPreferences({ getItem: () => '{"rate":-1}' }), defaultPreferences)
  assert.deepEqual(readPreferences(null), defaultPreferences)
  const view = presentation(prefs)
  assert.equal(experiences.length, 12)
  for (const item of experiences) {
    const localized = view.stop(item)
    for (const key of ['name','place','description','impact','alt'].filter(k => item[k])) assert.match(localized[key], /[\u1780-\u17ff]/)
    assert.notEqual(view.t(item.category), item.category)
  }
  const trip = { ...blankTrip, ids: ['lake'], travelers: 2 }
  const text = tripSummary(trip, view)
  for (const part of [view.stop(experiences[0]).name, view.t('Estimated expenses'), view.money(44), '1 USD ≈ 4100 KHR']) assert.ok(text.includes(part), part)
  assert.match(view.money(44), /180,400/)
  assert.equal(totals(trip).full, 44)
})
test('recommendations count configured breaks and transfers at the minute boundary', () => {
  const prefs = { interests: ['Nature','Food & Markets'], hours: 6, budget: 44, travelers: 2, meals: 5, transport: 10, transferMinutes: 0, mealMinutes: 0, startTime: '12:15' }
  assert.deepEqual(recommend(prefs).trip.ids, ['lake','market'])
  for (const field of ['transferMinutes', 'mealMinutes']) {
    const result = recommend({ ...prefs, [field]: 1 })
    assert.ok(result.coverage < 2)
    assert.ok(result.costs.minutes <= 360)
  }
  const all = recommend({ ...prefs, interests: [...new Set(experiences.map(x => x.category))], hours: 24, budget: 500 })
  assert.equal(all.coverage, 6)
  assert.equal(all.trip.startTime, '12:15')
  assert.ok(all.costs.minutes <= 24 * 60)
})
test('schedules activities, one meal, transfers and midnight in the shared summary', () => {
  const trip = { ...blankTrip, name: 'Lake evening', ids: ['market', 'lake'], startTime: '22:15', mealMinutes: 45, transferMinutes: 20, travelers: 2, meals: 4, transport: 6 }
  assert.deepEqual(timeline(trip).map(row => [row.kind, row.end - row.start]), [['activity',120], ['meal',45], ['transfer',20], ['activity',240]])
  const text = tripSummary(trip)
  for (const part of ['Lake evening','2 travelers','7 hrs 5 min','22:15–00:15 (+1d)','Phsar Chas','Tonlé Sap Lake','unverified','Group total · $82']) assert.ok(text.includes(part), part)
  assert.equal(totals({ ...trip, mealMinutes: 0 }).full, 74)
  assert.equal(totals({ ...trip, ids: [] }).full, 0)
  assert.deepEqual(timeline({ ...trip, ids: ['lake'], mealMinutes: 0 }).map(r => r.kind), ['activity'])
})
test('older saved trips and drafts acquire schedule defaults without losing their order or costs', () => {
  const old = { id: 'legacy', ids: ['market','lake'], name: 'Old trip', travelers: 2, transport: 10, meals: 5 }
  for (const trip of [readTrips({ getItem: () => JSON.stringify([old]) })[0], readDraft({ getItem: () => JSON.stringify(old) })]) {
    assert.equal(trip.startTime, '09:00')
    assert.deepEqual(trip.ids, old.ids)
    assert.equal(totals(trip).full, 88)
  }
})
test('multiple meals are spaced across stops and only scheduled meals consume money and time', () => {
  const trip = { ...blankTrip, ids: ['market','lake','artisans'], travelers: 2, meals: 5, mealMinutes: 20, mealBreaks: 2 }
  assert.deepEqual(timeline(trip).map(row => row.item?.id || row.kind), ['market','meal','transfer','lake','transfer','artisans','meal'])
  assert.equal(totals(trip).mealCost, 20)
  assert.equal(totals({ ...trip, ids: ['market'], mealBreaks: 3 }).mealCost, 10)
  assert.equal(totals({ ...trip, mealBreaks: 0 }).mealCost, 0)
  const prefs = { interests: ['Nature','Food & Markets'], hours: 7, budget: 44, travelers: 2, meals: 5, transport: 10 }
  assert.deepEqual(recommend(prefs).trip.ids, ['lake','market'])
  assert.ok(recommend({ ...prefs, mealBreaks: 2 }).coverage < 2)
  const longer = recommend({ ...prefs, hours: 7.5, budget: 49, mealBreaks: 2 })
  assert.deepEqual(longer.trip.ids, ['lake','market'])
  assert.equal(longer.costs.minutes, 450)
  assert.equal(longer.costs.full, 98)
})
const preferences = { interests: ['Nature', 'Food & Markets'], hours: 7, budget: 44, travelers: 2, meals: 5, transport: 10 }
test('covers both interests exactly at the group cost and duration limits', () => {
  const result = recommend(preferences)
  assert.deepEqual(result.trip.ids, ['lake', 'market'])
  assert.deepEqual(result.costs, { activities: 68, minutes: 420, mealCost: 10, transportCost: 10, full: 88 })
  assert.equal(result.remaining, 0)
  assert.deepEqual(recommend(preferences), result)
  for (const change of [{ hours: 6.99 }, { budget: 43.99 }]) {
    const limited = recommend({ ...preferences, ...change })
    assert.equal(limited.trip.ids.length, 1)
    assert.ok(limited.remaining >= 0)
  }
})
test('rejects infeasible preferences and supports a zero-cost stop', () => {
  for (const change of [{ interests: [] }, { budget: 9 }, { hours: 1 }, { travelers: 1.5 }])
    assert.equal(recommend({ ...preferences, ...change }), null)
  assert.deepEqual(recommend({ ...preferences, interests: ['Arts & Culture'], budget: 0, meals: 0, transport: 0 }).trip.ids, ['artisans'])
})
test('restores ordered drafts, handles invalid storage and clears after save', () => {
  const db = new Map()
  const storage = { getItem: key => db.get(key), setItem: (k,v) => db.set(k,v) }
  const trip = { ...blankTrip, id: 'saved', name: 'Morning', ids: ['market','lake'], travelers: 3, meals: '' }
  assert.ok(writeDraft(storage, trip))
  assert.deepEqual(readDraft(storage), trip)
  assert.ok(writeDraft(storage, blankTrip))
  assert.deepEqual(readDraft(storage), blankTrip)
  assert.deepEqual(readDraft({ getItem: () => '{' }), blankTrip)
  assert.deepEqual(readDraft(null), blankTrip)
  assert.equal(writeDraft(null, trip), false)
})
