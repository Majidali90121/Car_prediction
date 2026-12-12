import { MODELS, priceAt } from '../lib/model.js'
import { lakh } from '../lib/format.js'

export default function Compare3D({ car, coef, price, onPick }) {
  // The selected model shows the live API price so it always matches the headline number.
  const rows = MODELS.map((m) => ({ ...m, p: m.id === car.model ? price : priceAt(coef, car, { model: m.id }) }))
  const max = Math.max(...rows.map((r) => r.p), 1)
  const sorted = [...rows].sort((a, b) => b.p - a.p)
  return (
    <div className="panel compare-panel">
      <h3 className="panel-title">Same age &amp; mileage, different cars</h3>
      <p className="hint">Tap a bar to switch your car to that model.</p>
      <div className="bars-wrap">
        <div className="bars-scene">
          {sorted.map((r, i) => (
            <button
              key={r.id}
              className={`bar3 ${r.id === car.model ? 'on' : ''}`}
              style={{ '--h': Math.max(6, (r.p / max) * 210), '--c': r.color, '--i': i }}
              onClick={() => onPick(r.id)}
              aria-label={`${r.id}: ${lakh(r.p)} lakh`}
            >
              <span className="bar3-val">{lakh(r.p)}</span>
              <span className="bar3-body">
                <i className="b-front" />
                <i className="b-right" />
                <i className="b-top" />
              </span>
              <span className="bar3-name">{r.id}</span>
            </button>
          ))}
        </div>
        <div className="bars-floor" />
      </div>
    </div>
  )
}
