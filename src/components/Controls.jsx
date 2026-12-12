import { LIMITS } from '../lib/model.js'
import { clamp } from '../lib/format.js'

function Range({ label, unit, value, min, max, step, onChange, marks }) {
  const p = ((value - min) / (max - min)) * 100
  return (
    <div className="range">
      <div className="range-head">
        <label>{label}</label>
        <span className="range-num">
          <input
            type="number"
            inputMode="numeric"
            value={value}
            min={min}
            max={max}
            step={step}
            aria-label={label}
            onChange={(e) => onChange(clamp(Number(e.target.value) || 0, min, max))}
          />
          <em>{unit}</em>
        </span>
      </div>
      <input
        className="slider"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={`${label} slider`}
        style={{ '--p': `${p}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="range-marks">
        {marks.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  )
}

export default function Controls({ car, setCar }) {
  return (
    <div className="controls">
      <Range
        label="Car age"
        unit="years"
        value={car.age}
        min={LIMITS.age[0]}
        max={LIMITS.age[1]}
        step={1}
        marks={['New', '5', '10', '15', '20']}
        onChange={(age) => setCar((c) => ({ ...c, age }))}
      />
      <Range
        label="Mileage"
        unit="km"
        value={car.km}
        min={LIMITS.km[0]}
        max={LIMITS.km[1]}
        step={1000}
        marks={['0', '75k', '150k', '225k', '300k']}
        onChange={(km) => setCar((c) => ({ ...c, km }))}
      />
      <button
        className={`fuel ${car.cng ? 'is-cng' : ''}`}
        aria-pressed={!!car.cng}
        onClick={() => setCar((c) => ({ ...c, cng: c.cng ? 0 : 1 }))}
      >
        <span className="fuel-cube">
          <i className="fc fc-front">P</i>
          <i className="fc fc-back">G</i>
          <i className="fc fc-top" />
          <i className="fc fc-bottom" />
        </span>
        <span className="fuel-text">
          <strong>{car.cng ? 'CNG kit fitted' : 'Petrol only'}</strong>
          <em>Tap to flip &middot; aftermarket gas conversion</em>
        </span>
      </button>
    </div>
  )
}
