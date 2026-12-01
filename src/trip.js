export const experiences = [
  { id: 'lake', impact: 'Hiring a village boat guide can bring income to local households.', name: 'Kampong Phluk', category: 'Nature', place: 'Tonlé Sap Lake', hours: 4, price: 22, description: 'Take a boat past towering stilt houses and see how village life follows the rise and fall of the lake.', photo: 'Tonle Sap (7).jpg', author: 'Krzysztof Golik', license: 'by-sa/4.0', alt: 'Boats on Tonlé Sap Lake near Kampong Phluk' },
  { id: 'waterfall', name: 'Phnom Kulen Waterfall', category: 'Nature', place: 'Phnom Kulen National Park', hours: 6, price: 35, description: 'Head into the forested Kulen hills for a waterfall and a slower day outside the city.', photo: 'PhnomKulen.jpg', author: 'Narith5', license: 'by/2.0', alt: 'Water cascading over rocks at Phnom Kulen' },
  { id: 'artisans', impact: 'Buying work directly from Cambodian artisans can support their craft and income.', name: 'Artisans Angkor', category: 'Arts & Culture', place: 'Siem Reap City', hours: 1, price: 0, description: 'Watch Khmer artisans bring wood and stone to life with techniques passed down through generations.', photo: 'ArtisansAngkor.jpg', author: 'Bedan Maiywa', license: 'zero/1.0', alt: 'Artisan carving at the Artisans Angkor workshop' },
  { id: 'market', impact: 'Choosing snacks from independent stalls can direct spending to local vendors.', name: 'Old Market Food Walk', category: 'Food & Markets', place: 'Phsar Chas', hours: 2, price: 12, description: 'Browse the fresh produce stalls and pick up a few Khmer snacks in the heart of town.', photo: 'Siem Reap old market (1).jpg', author: 'Radosław Botev', license: 'by/3.0/pl', alt: 'Inside Siem Reap Old Market' },
  { id: 'circus', impact: 'Attending a performance can support paid work for Cambodian artists and crews.', name: 'Phare Cambodian Circus', category: 'Arts & Culture', place: 'Siem Reap City', hours: 1.5, price: 18, description: 'Spend an evening with Cambodian performers who tell local stories through acrobatics, music and theater.', photo: 'Phare Circus, Siem Reap, Cambodia - 49632967638.jpg', author: 'flowcomm', license: 'by/2.0', alt: 'Performers at Phare Cambodian Circus' },
  { id: 'cycle', name: 'Countryside Cycling', category: 'Adventure', place: 'Siem Reap Countryside', hours: 3, price: 15, description: 'Trade city streets for quiet lanes through rice fields and small villages at your own pace.', photo: "Cambodia's rice fields.jpg", author: 'Dmitry A. Mottl', license: 'by-sa/4.0', alt: 'Rice fields near Siem Reap' },
  { id: 'prek-toal', name: 'Prek Toal birdwatching', category: 'Nature', place: 'Prek Toal, Tonlé Sap', hours: 5, price: 38, description: 'Plan a guided outing from the floating village to look for waterbirds. Ask about seasonal access before setting out.' },
  { id: 'village', name: 'Banteay Srei village walk', category: 'Community', place: 'Banteay Srei District', hours: 2, price: 14, description: 'Arrange a walk with a village host along the lanes between homes and fields.', impact: 'Ask your host which households welcome visitors and where to buy local produce.' },
  { id: 'pottery', name: 'Khmer pottery workshop', category: 'Workshops', place: 'Khmer Ceramics & Fine Arts Centre', hours: 2, price: 25, description: 'Try centering clay on a wheel and shaping a bowl with a Cambodian potter.' },
  { id: 'cooking', name: 'Khmer cooking class', category: 'Food & Markets', place: 'Siem Reap City', hours: 3, price: 26, description: 'Choose a local cooking class to practice grinding spices and preparing a Khmer dish. Ask which ingredients are in season.' },
  { id: 'silk', name: 'Silk weaving in Puok', category: 'Arts & Culture', place: 'Artisans Angkor Silk Farm', hours: 2, price: 8, description: 'Follow the journey from mulberry leaves and silkworm cocoons to thread on a loom.' },
  { id: 'kayak', name: 'Me Chrey kayaking', category: 'Adventure', place: 'Me Chrey, Puok District', hours: 3, price: 28, description: 'Paddle near the floating village with a local guide. Ask which waterways are accessible at the current lake level.' },
]
export const hero = { photo: 'Sunset at Tonle Sap Lake.jpg', author: 'Wowan1978', license: 'by-sa/4.0' }
export const scheduleDefaults = { startTime: '09:00', transferMinutes: 30, mealMinutes: 30, mealBreaks: 1 }
export const blankTrip = { name: '', ids: [], travelers: 1, transport: 0, meals: 0, ...scheduleDefaults }
export const storageKey = 'reap-local-trips'
export const numberWithin = (value, min, max) => {
  const number = Number(value)
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : min
}
export const filterExperiences = (category, budget, time) => experiences.filter(item =>
  (!category || item.category === category) && item.price <= budget && item.hours <= time)
export const tripStops = (trip) => trip.ids.map(id => experiences.find(item => item.id === id)).filter(Boolean)
function scheduleSettings(trip) {
  const settings = { ...scheduleDefaults, ...trip }
  return {
    startTime: /^([01]\d|2[0-3]):[0-5]\d$/.test(settings.startTime) ? settings.startTime : scheduleDefaults.startTime,
    transferMinutes: Math.round(numberWithin(settings.transferMinutes, 0, 240)),
    mealMinutes: Math.round(numberWithin(settings.mealMinutes, 0, 240)),
    mealBreaks: Math.floor(numberWithin(settings.mealBreaks, 0, 3)),
  }
}
export function timeline(trip) {
  const { startTime, transferMinutes, mealMinutes, mealBreaks } = scheduleSettings(trip)
  const [hour, minute] = startTime.split(':').map(Number)
  let cursor = hour * 60 + minute
  const rows = []
  function append(kind, minutes, item) {
    rows.push({ kind, start: cursor, end: cursor + minutes, item })
    cursor += minutes
  }
  const stops = tripStops(trip)
  const breakCount = Math.min(mealBreaks, stops.length)
  // Anchor the first meal after stop one and spread additional meals over the remaining stops.
  const mealStops = new Set(Array.from({ length: breakCount }, (_, i) =>
    breakCount === 1 ? 0 : Math.round(i * (stops.length - 1) / (breakCount - 1))))
  stops.forEach((item, index) => {
    if (index && transferMinutes) append('transfer', transferMinutes)
    append('activity', item.hours * 60, item)
    if (mealMinutes && mealStops.has(index)) append('meal', mealMinutes)
  })
  return rows
}
export function clockTime(minute, language = 'en') {
  const day = Math.floor(minute / 1440)
  return String(Math.floor(minute / 60) % 24).padStart(2, '0') + ':' + String(minute % 60).padStart(2, '0') + (day ? ' (+' + day + (language === 'km' ? ' ថ្ងៃ)' : 'd)') : '')
}
export function totals(trip) {
  const rows = timeline(trip)
  const travelers = Math.floor(numberWithin(trip.travelers, 1, 99))
  const activities = rows.reduce((sum, row) => sum + (row.item?.price || 0), 0) * travelers
  const mealCost = rows.filter(row => row.kind === 'meal').length * numberWithin(trip.meals, 0, 10000) * travelers
  const transportCost = rows.length ? numberWithin(trip.transport, 0, 10000) : 0
  const minutes = rows.length ? rows.at(-1).end - rows[0].start : 0
  return { activities, minutes, mealCost, transportCost, full: activities + mealCost + transportCost }
}
export function moveStop(ids, index, offset) {
  const next = index + offset
  if (next < 0 || next >= ids.length) return ids
  const reordered = [...ids]
  ;[reordered[index], reordered[next]] = [reordered[next], reordered[index]]
  return reordered
}
export function readTrips(storage) {
  try {
    const trips = JSON.parse(storage.getItem(storageKey) || '[]')
    if (!Array.isArray(trips)) return []
    return trips.filter(trip => trip && typeof trip.id === 'string' && typeof trip.name === 'string' && Array.isArray(trip.ids))
      .map(trip => ({ ...trip, ...scheduleSettings(trip), ids: [...new Set(trip.ids)].filter(id => experiences.some(item => item.id === id)),
        travelers: Math.floor(numberWithin(trip.travelers, 1, 99)), transport: numberWithin(trip.transport, 0, 10000), meals: numberWithin(trip.meals, 0, 10000) }))
  } catch {
    return []
  }
}
export const draftKey = 'reap-local-draft'

export function readDraft(storage) {
  try {
    const draft = JSON.parse(storage.getItem(draftKey))
    if (!draft || typeof draft.name !== 'string' || !Array.isArray(draft.ids)) return blankTrip
    const result = { ...blankTrip, ...scheduleSettings(draft), name: draft.name, ids: [...new Set(draft.ids)].filter(id => experiences.some(item => item.id === id)) }
    if (typeof draft.id === 'string') result.id = draft.id
    for (const [key, min, max] of [['travelers', 1, 99], ['transport', 0, 10000], ['meals', 0, 10000]]) {
      const value = draft[key]
      result[key] = value === '' ? '' : numberWithin(value, min, max)
      if (key === 'travelers' && value !== '') result[key] = Math.floor(result[key])
    }
    return result
  } catch { return blankTrip }
}

export function writeDraft(storage, trip) {
  try {
    storage.setItem(draftKey, JSON.stringify(trip))
    return true
  } catch { return false }
}

export function recommend({ interests, hours, budget, travelers, meals, transport, ...schedule }) {
  if (![hours, budget, travelers, meals, transport].every(Number.isFinite) ||
      hours <= 0 || budget < 0 || meals < 0 || transport < 0 ||
      !Number.isInteger(travelers) || travelers < 1 || travelers > 99) return null
  const options = experiences.filter(item => interests.includes(item.category))
  let best = null
  // With 12 experiences there are at most 4,095 nonempty combinations.
  for (let mask = 1; mask < 2 ** options.length; mask++) {
    const stops = options.filter((_, i) => mask & (1 << i))
    const trip = { ...blankTrip, ...scheduleSettings(schedule), ids: stops.map(item => item.id), travelers, meals, transport }
    const costs = totals(trip)
    const remaining = (Math.round(budget * 100) * travelers - Math.round(costs.full * 100)) / 100
    if (remaining < 0 || costs.minutes > hours * 60) continue
    const coverage = new Set(stops.map(item => item.category)).size
    if (!best || coverage > best.coverage || (coverage === best.coverage &&
        (stops.length > best.trip.ids.length || (stops.length === best.trip.ids.length && costs.full < best.costs.full)))) {
      best = { trip, costs, coverage, remaining }
    }
  }
  return best
}
