export const experiences = [
  { id: 'lake', name: 'Kampong Phluk', category: 'Nature', place: 'Tonlé Sap Lake', hours: 4, price: 22, description: 'Take a boat past towering stilt houses and see how village life follows the rise and fall of the lake.', photo: 'Tonle Sap (7).jpg', author: 'Krzysztof Golik', license: 'by-sa/4.0', alt: 'Boats on Tonlé Sap Lake near Kampong Phluk' },
  { id: 'waterfall', name: 'Phnom Kulen Waterfall', category: 'Nature', place: 'Phnom Kulen National Park', hours: 6, price: 35, description: 'Head into the forested Kulen hills for a waterfall and a slower day outside the city.', photo: 'PhnomKulen.jpg', author: 'Narith5', license: 'by/2.0', alt: 'Water cascading over rocks at Phnom Kulen' },
  { id: 'artisans', name: 'Artisans Angkor', category: 'Arts & Culture', place: 'Siem Reap City', hours: 1, price: 0, description: 'Watch Khmer artisans bring wood and stone to life with techniques passed down through generations.', photo: 'ArtisansAngkor.jpg', author: 'Bedan Maiywa', license: 'zero/1.0', alt: 'Artisan carving at the Artisans Angkor workshop' },
  { id: 'market', name: 'Old Market Food Walk', category: 'Food & Markets', place: 'Phsar Chas', hours: 2, price: 12, description: 'Browse the fresh produce stalls and pick up a few Khmer snacks in the heart of town.', photo: 'Siem Reap old market (1).jpg', author: 'Radosław Botev', license: 'by/3.0/pl', alt: 'Inside Siem Reap Old Market' },
  { id: 'circus', name: 'Phare Cambodian Circus', category: 'Arts & Culture', place: 'Siem Reap City', hours: 1.5, price: 18, description: 'Spend an evening with Cambodian performers who tell local stories through acrobatics, music and theater.', photo: 'Phare Circus, Siem Reap, Cambodia - 49632967638.jpg', author: 'flowcomm', license: 'by/2.0', alt: 'Performers at Phare Cambodian Circus' },
  { id: 'cycle', name: 'Countryside Cycling', category: 'Adventure', place: 'Siem Reap Countryside', hours: 3, price: 15, description: 'Trade city streets for quiet lanes through rice fields and small villages at your own pace.', photo: "Cambodia's rice fields.jpg", author: 'Dmitry A. Mottl', license: 'by-sa/4.0', alt: 'Rice fields near Siem Reap' },
]
export const hero = { photo: 'Sunset at Tonle Sap Lake.jpg', author: 'Wowan1978', license: 'by-sa/4.0' }
export const blankTrip = { name: '', ids: [], travelers: 1, transport: 0, meals: 0 }
export const storageKey = 'reap-local-trips'
export const money = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: Number.isInteger(value) ? 0 : 2 }).format(value)
export const numberWithin = (value, min, max) => {
  const number = Number(value)
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : min
}
export const filterExperiences = (category, budget, time) => experiences.filter(item =>
  (!category || item.category === category) && item.price <= budget && item.hours <= time)
export const tripStops = (trip) => trip.ids.map(id => experiences.find(item => item.id === id)).filter(Boolean)
export function totals(trip) {
  const stops = tripStops(trip)
  const activities = stops.reduce((total, stop) => total + stop.price, 0) * trip.travelers
  const hours = stops.reduce((total, stop) => total + stop.hours, 0)
  return { activities, hours, full: activities + trip.transport + trip.meals * trip.travelers }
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
      .map(trip => ({ ...trip, ids: [...new Set(trip.ids)].filter(id => experiences.some(item => item.id === id)),
        travelers: Math.floor(numberWithin(trip.travelers, 1, 99)), transport: numberWithin(trip.transport, 0, 10000), meals: numberWithin(trip.meals, 0, 10000) }))
  } catch {
    return []
  }
}
