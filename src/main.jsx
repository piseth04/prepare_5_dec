import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bike, CalendarDays, Copy, Printer, Check, Clock3, Compass, Leaf, MapPin, Plus, SlidersHorizontal, Sparkles, Users, Palette, Trash2, Utensils, X } from 'lucide-react'
import { blankTrip, experiences, filterExperiences, hero, moveStop, numberWithin, readTrips, storageKey, totals, timeline, clockTime, scheduleDefaults } from './trip'
import Generator from './Generator'
import { readDraft, writeDraft } from './trip'
import ScheduleFields from './ScheduleFields'
import { estimateNote, rowTitle, tripSummary } from './summary'
import { preferenceKey, readPreferences, presentation } from './locale'
import './style.css'

const storage = {
  getItem: key => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value)
}

const categories = [['', 'All experiences', Compass], ['Nature', 'Nature', Leaf], ['Arts & Culture', 'Arts & Culture', Sparkles], ['Food & Markets', 'Food & Markets', Utensils], ['Adventure', 'Adventure', Bike], ['Community', 'Community', Users], ['Workshops', 'Workshops', Palette]]
const asset = name => import.meta.env.BASE_URL + 'photos/' + name + '.jpg'
const brand = t => <><span className="brand-mark"><Compass size={23} strokeWidth={1.5}/></span><span>reap<span className="brand-light">local</span><small>{t("SIEM REAP, CAMBODIA")}</small></span></>

function App() {
  const [prefs, setPrefs] = useState(() => readPreferences(storage))
  const [rateInput, setRateInput] = useState(String(prefs.rate))
  const view = presentation(prefs)
  const { t, money, duration } = view
  const pageTitle = t('Reap Local — Siem Reap beyond the temples')
  useEffect(() => {
    document.documentElement.lang = prefs.language
    document.title = pageTitle
  }, [prefs.language, pageTitle])
  function changePreference(key, value) {
    const next = { ...prefs, [key]: value }
    setPrefs(next)
    setMessage('')
    setNotice('')
    try {
      storage.setItem(preferenceKey, JSON.stringify(next))
      if (key === 'rate') setNotice(t('Rate updated.'))
    } catch { setNotice(t('Preferences could not be saved on this device.')) }
  }
  const [category, setCategory] = useState('')
  const [budget, setBudget] = useState(Infinity)
  const [time, setTime] = useState(Infinity)
  const [trip, setTrip] = useState(() => readDraft(storage))
  const [saved, setSaved] = useState(() => readTrips(storage))
  const [message, setMessage] = useState('')
  const [notice, setNotice] = useState('')
  const [draftFailed, setDraftFailed] = useState(false)
  useEffect(() => {
    const ok = writeDraft(storage, trip)
    setDraftFailed(!ok)
    if (ok) return
    const warn = e => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [trip])

  function canReplace() {
    const baseline = saved.find(item => item.id === trip.id) || blankTrip
    const changed = trip.name !== baseline.name || trip.ids.join() !== baseline.ids.join() ||
      ['travelers', 'meals', 'transport', ...Object.keys(scheduleDefaults)].some(key => String(trip[key]) !== String(baseline[key]))
    return !changed || window.confirm(t('Replace your unfinished itinerary? Choose Cancel to keep editing it.'))
  }
  const drawer = useRef(null)
  const nameInput = useRef(null)
  const filtered = filterExperiences(category, budget, time)
  const costs = totals(trip)
  const rows = timeline(trip)
  const summary = tripSummary(trip, view)
  const [manualCopy, setManualCopy] = useState(false)
  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary)
      setManualCopy(false)
      setMessage(t('Trip summary copied.'))
    } catch {
      setManualCopy(true)
      setMessage(t('Select and copy the summary below.'))
    }
  }

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(timer)
  }, [notice])

  function addStop(item) {
    const added = trip.ids.includes(item.id)
    setTrip({ ...trip, ids: added ? trip.ids.filter(id => id !== item.id) : [...trip.ids, item.id] })
    const feedback = t(added ? 'Removed from your trip' : 'Added to your trip') + ' · ' + item.name
    if (drawer.current.open) setMessage(feedback)
    else setNotice(feedback)
  }

  function writeTrips(next) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
      setSaved(next)
      return true
    } catch {
      setMessage(t('This browser could not save your changes. Keep this tab open to retain your current trip.'))
      return false
    }
  }

  function saveTrip(event) {
    event.preventDefault()
    const name = trip.name.trim()
    if (!name) {
      setMessage(t('Enter a trip name to save your itinerary.'))
      nameInput.current.focus()
      return
    }
    if (!trip.ids.length) {
      setMessage(t('Add an experience before saving your itinerary.'))
      return
    }
    const entry = { ...trip, name, id: trip.id || crypto.getRandomValues(new Uint32Array(4)).join('-'), travelers: numberWithin(trip.travelers, 1, 99), transport: numberWithin(trip.transport, 0, 10000), meals: numberWithin(trip.meals, 0, 10000) }
    const next = saved.some(item => item.id === entry.id) ? saved.map(item => item.id === trip.id ? entry : item) : [...saved, entry]
    if (writeTrips(next)) {
      setTrip(blankTrip)
      setMessage(t('Itinerary saved on this device.'))
    }
  }

  function newTrip() {
    if (!canReplace()) return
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
    <a className="skip-link" href="#generate">{t("Skip to planner")}</a>
    <header className="site-header" id="top">
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label={t("Reap Local home")}>{brand(t)}</a>
        <nav aria-label={t("Main navigation")}><a href="#discover">{t("Explore")}</a></nav>
        <div className="preferences">
          <label><span>{t("Language")}</span><select value={prefs.language} onChange={e => changePreference('language', e.target.value)}><option value="en" lang="en">English</option><option value="km" lang="km">ខ្មែរ</option></select></label>
          <label><span>{t("Currency")}</span><select value={prefs.currency} onChange={e => changePreference('currency', e.target.value)}><option>USD</option><option>KHR</option></select></label>
        </div>
        <button className="button header-trip" onClick={openDrawer}><CalendarDays size={17}/> {t("My itinerary")} {trip.ids.length > 0 && <span className="count">{trip.ids.length}</span>}</button>
      </div>
      {prefs.currency === 'KHR' && <form className="shell exchange-rate" onSubmit={e => { e.preventDefault(); changePreference('rate', Number(rateInput)) }}>
        <span>{view.rateNote}</span><label>{t('KHR per USD')}<input required type="number" min="1" max="100000" step="any" value={rateInput} onChange={e => setRateInput(e.target.value)}/></label>
        <button className="chip" type="submit">{t("Apply rate")}</button>
      </form>}
    </header>
    <main>
      <section className="hero">
        <img className="hero-image" src={asset('hero')} alt="" fetchPriority="high"/>
        <div className="shell hero-layout">
          <div className="max-w-[780px]">
            <p className="eyebrow"><span/>{prefs.language === 'en' && <><b lang="km">សៀមរាប</b><i/></>}{t("SIEM REAP, CAMBODIA")}</p>
            <h1>{t("Siem Reap")}<br/><em>{t("beyond the temples.")}</em></h1>
            <p className="hero-description">{t("From lakeside villages to Khmer workshops, discover the places and people that make Siem Reap worth staying for.")}</p>
            <div className="hero-actions">
              <a className="button gold" href="#generate">{t("Smart Trip Generator")} <ArrowRight size={18}/></a>
              <a className="button glass" href="#discover">{t("Explore experiences")}</a>
            </div>
          </div>
          <span className="hero-location"><MapPin size={15}/> {t("TONLÉ SAP LAKE")}</span>
        </div>
      </section>
      <Generator view={view} onUse={next => { if (canReplace()) { setTrip(next); openDrawer(); setMessage(t('Recommended stops added. You can reorder them below.')) } }}/>
      {draftFailed && <p className="shell" role="alert">{t("Draft storage is unavailable. Keep this tab open to retain your edits.")}</p>}
      <section className="shell discovery" id="discover" aria-labelledby="discover-title">
        <div className="section-heading">
          <div><p className="eyebrow section-label"><span/> {t("EXPLORE SIEM REAP")}</p><h2 id="discover-title">{t("Find your kind of adventure.")}</h2></div>
          <p>{t("Make time for the things you love, from forest waterfalls and country lanes to markets and Khmer craft.")}</p>
        </div>
        <div className="filter-bar">
          <div className="categories" role="group" aria-label={t("Filter by interest")}>
            {categories.map(([value, label, Icon]) => <button key={label} className="chip" type="button" aria-pressed={category === value} onClick={() => setCategory(value)}><Icon size={15}/>{t(label)}</button>)}
          </div>
          <div className="selects">
            <label><SlidersHorizontal size={16}/><select aria-label={t("Maximum budget per person")} value={budget} onChange={e => setBudget(Number(e.target.value))}><option value={Infinity}>{t("Any budget")}</option><option value={0}>{t("Free")}</option><option value={15}>{t('Up to')} {money(15)}</option><option value={25}>{t('Up to')} {money(25)}</option><option value={40}>{t('Up to')} {money(40)}</option></select></label>
            <label><Clock3 size={16}/><select aria-label={t("Maximum time per experience")} value={time} onChange={e => setTime(Number(e.target.value))}><option value={Infinity}>{t("Any duration")}</option><option value={2}>{t('Up to')} {duration(120)}</option><option value={4}>{t('Up to')} {duration(240)}</option><option value={8}>{t('Up to')} {duration(480)}</option></select></label>
          </div>
        </div>
        <div className="results"><span aria-live="polite">{filtered.length} {t(filtered.length === 1 ? 'experience' : 'experiences')}</span><span>{t('Sample estimates per person')} · {view.currency}</span></div>
        {filtered.length ? <div className="experience-grid">
          {filtered.map(source => {
            const item = view.stop(source)
            const added = trip.ids.includes(item.id)
            return <article className="card" key={item.id}>
              <div className={item.photo ? "card-photo" : "card-category"}>{item.photo && <img src={asset(item.id)} alt={item.alt} loading="lazy" decoding="async"/>}<span className="tag">{t(item.category)}</span></div>
              <div className="card-content">
                <p className="location"><MapPin size={14}/>{item.place}</p>
                <h3>{item.name}</h3><p className="description">{item.description}</p>
                {item.impact && <p className="impact"><strong>{t("Community connection")}</strong>{item.impact}</p>}
                <div className="card-bottom"><span><Clock3 size={15}/> {duration(item.hours * 60)}</span><strong>{item.price ? money(item.price) : t('Free')}</strong>
                  <button className="card-add" aria-pressed={added} aria-label={t(added ? 'Remove' : 'Add') + ' ' + item.name} onClick={() => addStop(item)}>{added ? <Check size={17}/> : <Plus size={17}/>} {t(added ? 'Added' : 'Add to trip')}</button>
                </div>
              </div>
            </article>
          })}
        </div> : <div className="empty"><Compass size={34}/><h3>{t("No experiences match these filters.")}</h3><button className="button gold" onClick={clearFilters}>{t("Clear filters")}</button></div>}
      </section>
    </main>
    <footer><div className="shell footer-inner"><a className="brand" href="#top" aria-label={t("Reap Local home")}>{brand(t)}</a><details><summary>{t("Photo credits")}</summary><ul>{[hero, ...experiences.filter(item => item.photo)].map(item => <li key={item.photo}><a href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(item.photo.replaceAll(' ', '_'))}>{item.photo}</a> · {item.author} · <a href={(item.license.startsWith('zero') ? 'https://creativecommons.org/publicdomain/' : 'https://creativecommons.org/licenses/') + item.license + '/'}>CC {item.license.replaceAll('/', ' ').toUpperCase()}</a> · {t('resized and cropped in layout')}{item === hero ? ', ' + t('mirrored and color-adjusted') : ''}</li>)}</ul></details><a href="#top">{t("Back to top")} <ArrowUp size={15}/></a></div></footer>
    <div className="toast" role="status">{notice}</div>
    <dialog className="drawer" ref={drawer} aria-labelledby="trip-title" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      <div className="drawer-content">
        <div className="drawer-header"><div><p className="eyebrow section-label"><span/> {t("TRIP PLANNER")}</p><h2 id="trip-title">{t("My itinerary")}</h2></div><button className="icon-button" aria-label={t("Close itinerary")} onClick={() => drawer.current.close()}><X size={22}/></button></div>
        <p className="form-message" role="status">{t(draftFailed ? 'Draft storage is unavailable. Keep this tab open.' : 'Draft saved automatically in this browser.')}</p>
        <form onSubmit={saveTrip}>
          <label className="field">{t("Trip name")}<input ref={nameInput} maxLength={70} value={trip.name} placeholder={t("Weekend in Siem Reap")} onChange={e => setTrip({ ...trip, name: e.target.value })}/></label>
          <ScheduleFields t={t} values={trip} onChange={(key, value) => setTrip({ ...trip, [key]: value })}/>
          {trip.ids.length ? <ol className="stops">{rows.map(row => {
            const item = row.item && view.stop(row.item)
            const index = item ? trip.ids.indexOf(item.id) : -1
            return <li className={row.kind} key={item?.id || row.kind + row.start}>
              <div className="stop-info"><small className="time-range">{clockTime(row.start, prefs.language)}–{clockTime(row.end, prefs.language)}</small>
                <strong>{rowTitle(row, view)}</strong>{item && <small>{item.place} · {money(item.price)} {t("per person")}</small>}
              </div>
              {item && <div className="stop-actions">
                <button type="button" className="icon-button" disabled={index === 0} aria-label={t('Move up') + ' ' + item.name} onClick={() => setTrip({ ...trip, ids: moveStop(trip.ids, index, -1) })}><ArrowUp size={16}/></button>
                <button type="button" className="icon-button" disabled={index === trip.ids.length - 1} aria-label={t('Move down') + ' ' + item.name} onClick={() => setTrip({ ...trip, ids: moveStop(trip.ids, index, 1) })}><ArrowDown size={16}/></button>
                <button type="button" className="icon-button" aria-label={t('Remove') + ' ' + item.name} onClick={() => addStop(item)}><Trash2 size={16}/></button>
              </div>}
            </li>
          })}</ol> : <div className="drawer-empty"><CalendarDays size={26}/><p>{t("Add experiences to start your itinerary.")}</p><a href="#discover" onClick={() => drawer.current.close()}><ArrowLeft size={16}/> {t("Browse experiences")}</a></div>}
          <section className="estimate" aria-labelledby="estimate-title"><h3 id="estimate-title">{t("Estimated expenses")}</h3>
            <div className="expense-fields">{[['travelers', 'Travelers', 1, 99], ['transport', 'Shared transport (USD)', 0, 10000], ['meals', 'Per meal, per person (USD)', 0, 10000]].map(([key, title, min, max]) => <label className="field" key={key}>{t(title)}<input required type="number" min={min} max={max} step={key === 'travelers' ? 1 : '0.01'} value={trip[key]} onChange={e => setTrip({ ...trip, [key]: e.target.value })}/></label>)}</div>
            <dl>{[['Activities', money(costs.activities)], ['Meals for the group', money(costs.mealCost)], ['Shared transport', money(costs.transportCost)], ['Total itinerary time', duration(costs.minutes)], ['Group total', money(costs.full)]].map(([title, value], i) =>
              <div key={title} className={i === 4 ? 'total' : ''}><dt>{t(title)}</dt><dd>{value}</dd></div>)}</dl>
            {view.rateNote && <p>{view.rateNote}</p>}<p>{t(estimateNote)}</p>
          </section>
          <div className="drawer-actions"><button className="button gold" type="submit"><Check size={17}/> {t("Save itinerary")}</button><button className="button outline" type="button" onClick={newTrip}>{t("New trip")}</button></div>
          {rows.length > 0 && <div className="share-actions">
            <button type="button" className="button outline" onClick={e => { if (e.currentTarget.form.reportValidity()) copySummary() }}><Copy size={16}/> {t("Copy summary")}</button>
            <button type="button" className="button outline" onClick={e => { if (e.currentTarget.form.reportValidity()) window.print() }}><Printer size={16}/> {t("Print / PDF")}</button>
          </div>}
          {manualCopy && rows.length > 0 && <label className="field">{t("Trip summary")}<textarea readOnly value={summary} onFocus={e => e.target.select()}/></label>}
          <p className="form-message" role="status">{message}</p>
        </form>
        <section className="saved" aria-labelledby="saved-title"><h3 id="saved-title">{t("Saved itineraries")}</h3>
          {saved.length ? <ul>{saved.map(item => <li key={item.id}><button className="saved-load flex-1 text-left" onClick={() => { if (!canReplace()) return; setTrip(item); setMessage(t('Loaded') + ' · ' + item.name); nameInput.current.focus() }}><strong>{item.name}</strong><small>{item.ids.length} {t('stops')} · {money(totals(item).full)}</small></button><button className="icon-button" aria-label={t('Delete') + ' ' + item.name} onClick={() => { if (writeTrips(saved.filter(entry => entry.id !== item.id))) { if (trip.id === item.id) setTrip({ ...trip, id: undefined }); setMessage(t('Saved itinerary deleted.')) } }}><Trash2 size={16}/></button></li>)}</ul> : <p>{t("Saved trips appear here and stay on this device.")}</p>}
        </section>
      </div>
    </dialog>
    <article className="print-trip"><h1>{trip.name.trim() || t('Siem Reap itinerary')}</h1><pre>{summary.slice(summary.indexOf('\n') + 1)}</pre></article>
  </>
}
createRoot(document.getElementById('root')).render(<App/>)
