import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bike, CalendarDays, Check, Clock3, Compass, Leaf, MapPin, Plus, SlidersHorizontal, Sparkles, Trash2, Utensils, X } from 'lucide-react'
import { blankTrip, experiences, filterExperiences, hero, money, moveStop, numberWithin, readTrips, storageKey, totals, tripStops } from './trip'
import './style.css'

const categories = [['', 'All experiences', Compass], ['Nature', 'Nature', Leaf], ['Arts & Culture', 'Arts & Culture', Sparkles], ['Food & Markets', 'Food & Markets', Utensils], ['Adventure', 'Adventure', Bike]]
const duration = hours => hours + ' hr' + (hours === 1 ? '' : 's')
const asset = name => import.meta.env.BASE_URL + 'photos/' + name + '.jpg'
const brand = <><span className="brand-mark"><Compass size={23} strokeWidth={1.5}/></span><span>reap<span className="brand-light">local</span><small>SIEM REAP, CAMBODIA</small></span></>

function App() {
  const [category, setCategory] = useState('')
  const [budget, setBudget] = useState(Infinity)
  const [time, setTime] = useState(Infinity)
  const [trip, setTrip] = useState(blankTrip)
  const [saved, setSaved] = useState(() => readTrips({ getItem: key => window.localStorage.getItem(key) }))
  const [message, setMessage] = useState('')
  const [notice, setNotice] = useState('')
  const drawer = useRef(null)
  const nameInput = useRef(null)
  const filtered = filterExperiences(category, budget, time)
  const costs = totals({ ...trip, travelers: numberWithin(trip.travelers, 1, 99), transport: numberWithin(trip.transport, 0, 10000), meals: numberWithin(trip.meals, 0, 10000) })

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(timer)
  }, [notice])

  function addStop(item) {
    const added = trip.ids.includes(item.id)
    setTrip({ ...trip, ids: added ? trip.ids.filter(id => id !== item.id) : [...trip.ids, item.id] })
    setNotice(added ? item.name + ' removed from your trip.' : item.name + ' added to your trip.')
  }

  function writeTrips(next) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
      setSaved(next)
      return true
    } catch {
      setMessage('This browser could not save your changes. Keep this tab open to retain your current trip.')
      return false
    }
  }

  function saveTrip(event) {
    event.preventDefault()
    const name = trip.name.trim()
    if (!name) {
      setMessage('Enter a trip name to save your itinerary.')
      nameInput.current.focus()
      return
    }
    if (!trip.ids.length) {
      setMessage('Add an experience before saving your itinerary.')
      return
    }
    const entry = { ...trip, name, id: trip.id || crypto.getRandomValues(new Uint32Array(4)).join('-'), travelers: numberWithin(trip.travelers, 1, 99), transport: numberWithin(trip.transport, 0, 10000), meals: numberWithin(trip.meals, 0, 10000) }
    const next = trip.id ? saved.map(item => item.id === trip.id ? entry : item) : [...saved, entry]
    if (writeTrips(next)) {
      setTrip(blankTrip)
      setMessage('Itinerary saved on this device.')
    }
  }

  function newTrip() {
    setTrip(blankTrip)
    setMessage('')
    nameInput.current.focus()
  }

  function openDrawer() {
    setMessage('')
    drawer.current.showModal()
  }

  function clearFilters() {
    setCategory('')
    setBudget(Infinity)
    setTime(Infinity)
  }

  return <>
    <header className="site-header" id="top">
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label="Reap Local home">{brand}</a>
        <nav aria-label="Main navigation"><a href="#discover">Explore</a></nav>
        <button className="button header-trip" onClick={openDrawer}><CalendarDays size={17}/> My itinerary {trip.ids.length > 0 && <span className="count">{trip.ids.length}</span>}</button>
      </div>
    </header>
    <main>
      <section className="hero">
        <img className="hero-image" src={asset('hero')} alt="" fetchPriority="high"/>
        <div className="shell hero-layout">
          <div className="max-w-[780px]">
            <p className="eyebrow"><span/> សៀមរាប <i/> SIEM REAP, CAMBODIA</p>
            <h1>Siem Reap<br/><em>beyond the temples.</em></h1>
            <p className="hero-description">From lakeside villages to Khmer workshops, discover the places and people that make Siem Reap worth staying for.</p>
            <div className="hero-actions">
              <a className="button gold" href="#discover">Explore experiences <ArrowRight size={18}/></a>
              <button className="button glass" onClick={openDrawer}><CalendarDays size={17}/> Plan my trip</button>
            </div>
          </div>
          <span className="hero-location"><MapPin size={15}/> TONLÉ SAP LAKE</span>
        </div>
      </section>
      <section className="shell discovery" id="discover" aria-labelledby="discover-title">
        <div className="section-heading">
          <div><p className="eyebrow section-label"><span/> EXPLORE SIEM REAP</p><h2 id="discover-title">Find your kind of adventure.</h2></div>
          <p>Make time for the things you love, from forest waterfalls and country lanes to markets and Khmer craft.</p>
        </div>
        <div className="filter-bar">
          <div className="categories" role="group" aria-label="Filter by interest">
            {categories.map(([value, label, Icon]) => <button key={label} className="chip" type="button" aria-pressed={category === value} onClick={() => setCategory(value)}><Icon size={15}/>{label}</button>)}
          </div>
          <div className="selects">
            <label><SlidersHorizontal size={16}/><select aria-label="Maximum budget per person" value={budget} onChange={e => setBudget(Number(e.target.value))}><option value={Infinity}>Any budget</option><option value={0}>Free</option><option value={15}>Up to $15</option><option value={25}>Up to $25</option><option value={40}>Up to $40</option></select></label>
            <label><Clock3 size={16}/><select aria-label="Maximum time per experience" value={time} onChange={e => setTime(Number(e.target.value))}><option value={Infinity}>Any duration</option><option value={2}>Up to 2 hours</option><option value={4}>Up to 4 hours</option><option value={8}>Up to 8 hours</option></select></label>
          </div>
        </div>
        <div className="results"><span aria-live="polite">{filtered.length} {filtered.length === 1 ? 'experience' : 'experiences'}</span><span>Sample estimates · USD per person</span></div>
        {filtered.length ? <div className="experience-grid">
          {filtered.map(item => {
            const added = trip.ids.includes(item.id)
            return <article className="card" key={item.id}>
              <div className="card-photo"><img src={asset(item.id)} alt={item.alt} loading="lazy"/><span className="tag">{item.category}</span></div>
              <div className="card-content">
                <p className="location"><MapPin size={14}/>{item.place}</p>
                <h3>{item.name}</h3><p className="description">{item.description}</p>
                <div className="card-bottom"><span><Clock3 size={15}/> {duration(item.hours)}</span><strong>{item.price ? money(item.price) : 'Free'}</strong>
                  <button className="card-add" aria-pressed={added} aria-label={(added ? 'Remove ' : 'Add ') + item.name + (added ? ' from itinerary' : ' to itinerary')} onClick={() => addStop(item)}>{added ? <Check size={17}/> : <Plus size={17}/>} {added ? 'Added' : 'Add to trip'}</button>
                </div>
              </div>
            </article>
          })}
        </div> : <div className="empty"><Compass size={34}/><h3>No experiences match these filters.</h3><button className="button gold" onClick={clearFilters}>Clear filters</button></div>}
      </section>
    </main>
    <footer><div className="shell footer-inner"><a className="brand" href="#top" aria-label="Reap Local home">{brand}</a><details><summary>Photo credits</summary><ul>{[hero, ...experiences].map(item => <li key={item.photo}><a href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(item.photo.replaceAll(' ', '_'))}>{item.photo}</a> · {item.author} · <a href={(item.license.startsWith('zero') ? 'https://creativecommons.org/publicdomain/' : 'https://creativecommons.org/licenses/') + item.license + '/'}>CC {item.license.replaceAll('/', ' ').toUpperCase()}</a> · resized and cropped in layout{item === hero ? ", mirrored and color-adjusted" : ""}</li>)}</ul></details><a href="#top">Back to top <ArrowUp size={15}/></a></div></footer>
    <div className="toast" role="status">{notice}</div>
    <dialog className="drawer" ref={drawer} aria-labelledby="trip-title" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      <div className="drawer-content">
        <div className="drawer-header"><div><p className="eyebrow section-label"><span/> TRIP PLANNER</p><h2 id="trip-title">My itinerary</h2></div><button className="icon-button" aria-label="Close itinerary" onClick={() => drawer.current.close()}><X size={22}/></button></div>
        <form onSubmit={saveTrip}>
          <label className="field">Trip name<input ref={nameInput} maxLength={70} value={trip.name} placeholder="Weekend in Siem Reap" onChange={e => setTrip({ ...trip, name: e.target.value })}/></label>
          {trip.ids.length ? <ol className="stops">{tripStops(trip).map((item, index) => <li key={item.id}><span className="stop-number">{index + 1}</span><div className="stop-info"><strong>{item.name}</strong><small>{duration(item.hours)} · {money(item.price)} per person</small></div><button type="button" className="icon-button" disabled={index === 0} aria-label={'Move ' + item.name + ' up'} onClick={() => setTrip({ ...trip, ids: moveStop(trip.ids, index, -1) })}><ArrowUp size={16}/></button><button type="button" className="icon-button" disabled={index === trip.ids.length - 1} aria-label={'Move ' + item.name + ' down'} onClick={() => setTrip({ ...trip, ids: moveStop(trip.ids, index, 1) })}><ArrowDown size={16}/></button><button type="button" className="icon-button" aria-label={'Remove ' + item.name} onClick={() => addStop(item)}><Trash2 size={16}/></button></li>)}</ol> : <div className="drawer-empty"><CalendarDays size={26}/><p>Add experiences to start your itinerary.</p><a href="#discover" onClick={() => drawer.current.close()}><ArrowLeft size={16}/> Browse experiences</a></div>}
          <section className="estimate" aria-labelledby="estimate-title"><h3 id="estimate-title">Estimated expenses</h3>
            <div className="expense-fields">{[['travelers', 'Travelers', 1, 99], ['transport', 'Transport (group)', 0, 10000], ['meals', 'Meals (per person)', 0, 10000]].map(([key, title, min, max]) => <label className="field" key={key}>{title}<input required type="number" min={min} max={max} step={key === 'travelers' ? 1 : '0.01'} value={trip[key]} onChange={e => setTrip({ ...trip, [key]: e.target.value })}/></label>)}</div>
            <dl><div><dt>Activities</dt><dd>{money(costs.activities)}</dd></div><div><dt>Activity time</dt><dd>{duration(costs.hours)}</dd></div><div className="total"><dt>Group total (USD)</dt><dd>{money(costs.full)}</dd></div></dl>
            <p>Sample costs. Add any meals and shared transport you expect to pay for. Activity time excludes travel between stops.</p>
          </section>
          <div className="drawer-actions"><button className="button gold" type="submit"><Check size={17}/> Save itinerary</button><button className="button outline" type="button" onClick={newTrip}>New trip</button></div>
          <p className="form-message" role="status">{message}</p>
        </form>
        <section className="saved" aria-labelledby="saved-title"><h3 id="saved-title">Saved itineraries</h3>
          {saved.length ? <ul>{saved.map(item => <li key={item.id}><button className="saved-load flex-1 text-left" onClick={() => { setTrip(item); setMessage('Loaded ' + item.name + '.'); nameInput.current.focus() }}><strong>{item.name}</strong><small>{item.ids.length} stops · {money(totals(item).full)}</small></button><button className="icon-button" aria-label={'Delete ' + item.name} onClick={() => { if (writeTrips(saved.filter(entry => entry.id !== item.id))) { if (trip.id === item.id) setTrip({ ...trip, id: undefined }); setMessage('Saved itinerary deleted.') } }}><Trash2 size={16}/></button></li>)}</ul> : <p>Saved trips appear here and stay on this device.</p>}
        </section>
      </div>
    </dialog>
  </>
}
createRoot(document.getElementById('root')).render(<App/>)
