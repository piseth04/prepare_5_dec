import React from 'react'

export default function ScheduleFields({ values, onChange, t }) {
  return <fieldset className="schedule-fields"><legend>{t("Schedule")}</legend>
    <div className="generator-fields">
      <label className="field">{t("Starting time")}<input type="time" required value={values.startTime} onChange={e => onChange('startTime', e.target.value)}/></label>
      {[['transferMinutes', 'Transfer per leg (min)', 240], ['mealMinutes', 'Minutes per meal', 240], ['mealBreaks', 'Meal breaks', 3]].map(([key, label, max]) =>
        <label key={key} className="field">{t(label)}<input type="number" min="0" max={max} step="1" required value={values[key]} onChange={e => onChange(key, e.target.value)}/></label>)}
    </div>
    <p className="sample-note">{t('Transfers are unverified estimates between stops. The first meal follows the first stop. Extra meals are spaced across later stops, at most one per stop. Set meals or minutes to 0 to skip meal costs.')}</p>
  </fieldset>
}
