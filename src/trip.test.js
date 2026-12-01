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
  assert.deepEqual(totals({ ...blankTrip, ids, travelers: 2, transport: 10, meals: 5 }), { activities: 68, hours: 6, full: 88 })
})
test('loads saved trips and handles malformed storage', () => {
  const saved = { ...blankTrip, id: 'trip', name: 'Weekend', ids: ['lake'] }
  assert.deepEqual(readTrips({ getItem: () => JSON.stringify([saved]) }), [saved])
  assert.deepEqual(readTrips({ getItem: () => '{' }), [])
  assert.deepEqual(readTrips({ getItem: () => JSON.stringify([null, { ...saved, ids: ['lake','lake','invalid'], travelers: -1 }]) }), [saved])
})
