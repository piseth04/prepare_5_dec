import React, { useState } from 'react'
import { experiences, recommend, scheduleDefaults, tripStops } from './trip'
import ScheduleFields from './ScheduleFields'

const fields = [
  ['hours', 'Available trip hours', 0.25, 24, 0.25],
  ['budget', 'Budget per person (USD)', 0, 100000, 0.01],
  ['travelers', 'Travelers', 1, 99, 1],
  ['meals', 'Per meal, per person (USD)', 0, 10000, 0.01],
  ['transport', 'Shared transport (USD)', 0, 10000, 0.01],
]

export default function Generator({ onUse, view }) {
  const { t, money, duration } = view
  const [interests, setInterests] = useState([])
  const [values, setValues] = useState({ hours: 6, budget: 45, travelers: 2, meals: 5, transport: 10, ...scheduleDefaults })
  const [result, setResult] = useState(undefined)
  function update(key, value) {
    setValues({ ...values, [key]: value })
    setResult(undefined)
  }
  return <section className="shell generator" id="generate" tabIndex="-1" aria-labelledby="generator-title">
    <h2 id="generator-title">{t("Smart Trip Generator")}</h2>
    <p>{t("Choose your interests and set a budget. We’ll find a mix of stops that fits your group.")}</p>
    <form onSubmit={e => { e.preventDefault(); setResult(recommend({ interests, ...Object.fromEntries(Object.entries(values).map(([k,v]) => [k, k === 'startTime' ? v : Number(v)])) })) }}>
      <fieldset><legend>{t("What interests you?")}</legend><div className="categories">{[...new Set(experiences.map(i => i.category))].map(category =>
        <button type="button" key={category} className="chip" aria-pressed={interests.includes(category)} onClick={() => {
          setInterests(interests.includes(category) ? interests.filter(i => i !== category) : [...interests, category]); setResult(undefined)
        }}>{t(category)}</button>)}</div></fieldset>
      <div className="generator-fields">{fields.map(([key, label, min, max, step]) => <label className="field" key={key}>{t(label)}<input required type="number" {...{ min, max, step }} value={values[key]} onChange={e => update(key, e.target.value)}/></label>)}</div>
      <ScheduleFields t={t} values={values} onChange={update}/>
      <p className="sample-note">{t("Sample USD costs and activity times. Confirm prices, opening hours and availability locally.")}</p>
      <button className="button gold">{t("Generate itinerary")}</button>
    </form>
    <div aria-live="polite">{result === null && <p className="estimate">{t(interests.length ? 'No matching stop fits. Try more hours, a larger budget, or another interest.' : 'Choose at least one interest to generate your itinerary.')}</p>}
    {result && <div className="estimate"><h3>{t("Your recommended itinerary")}</h3><ol>{tripStops(result.trip).map(view.stop).map(item => <li key={item.id}><strong>{item.name}</strong> · {duration(item.hours * 60)} · {money(item.price)} {t("per person")}<br/>{t('Matches your interest in')} {t(item.category)}. {item.description}{item.impact && <p>{item.impact}</p>}</li>)}</ol>
      <dl>{[['Activities', money(result.costs.activities)], ['Meals for the group', money(result.costs.mealCost)], ['Shared transport', money(result.costs.transportCost)], ['Total itinerary time', duration(result.costs.minutes)], ['Estimated group expenses', money(result.costs.full)], ['Remaining group budget', money(result.remaining)]].map(([label, value]) => <div key={label}><dt>{t(label)}</dt><dd>{value}</dd></div>)}</dl>
      {view.rateNote && <p>{view.rateNote}</p>}
      <button className="button gold" onClick={() => onUse(result.trip)}>{t("Use in itinerary editor")}</button></div>}</div>
  </section>
}
