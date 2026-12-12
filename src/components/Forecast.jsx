import { useState } from 'react'
import Section from './Section.jsx'
import { priceAt } from '../lib/model.js'
import { lakh, pkr } from '../lib/format.js'

const W = 620
const H = 280
const M = { l: 42, r: 16, t: 18, b: 34 }

export default function Forecast({ car, coef, price }) {
  const [perYear, setPerYear] = useState(12000)
  const [hold, setHold] = useState(3)
  const pts = Array.from({ length: 11 }, (_, y) => ({
    y,
    v: y === 0 ? Math.max(0, price) : priceAt(coef, car, { age: car.age + y, km: car.km + y * perYear }),
  }))
  const top = Math.max(5, Math.ceil(Math.max(...pts.map((p) => p.v)) / 5) * 5)
  const X = (y) => M.l + (y / 10) * (W - M.l - M.r)
  const Y = (v) => M.t + (1 - v / top) * (H - M.t - M.b)
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.y).toFixed(1)},${Y(p.v).toFixed(1)}`).join(' ')
  const area = `${line} L${X(10)},${Y(0)} L${X(0)},${Y(0)} Z`
  const at = pts[hold]
  const lost = pts[0].v - at.v
  const pct = pts[0].v ? (lost / pts[0].v) * 100 : 0

  return (
    <Section id="future" eyebrow="Forecast" title="What will it be worth later?" lead="Project the same car forward: it gets a year older and drives more kilometres every year.">
      <div className="future-grid">
        <div className="panel chart-panel">
          <h3 className="panel-title">Value over the next 10 years</h3>
          <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Projected value over ten years">
            <defs>
              <linearGradient id="fgrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="var(--accent)" stopOpacity=".45" />
                <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 5, 10, 15, 20, 25, 30, 35].filter((g) => g <= top).map((g) => (
              <g key={g}>
                <line className="grid" x1={M.l} x2={W - M.r} y1={Y(g)} y2={Y(g)} />
                <text className="tick" x={M.l - 8} y={Y(g) + 4} textAnchor="end">{g}</text>
              </g>
            ))}
            <path className="area" d={area} fill="url(#fgrad)" />
            <path className="fline" d={line} />
            {pts.map((p) => (
              <g key={p.y} onClick={() => setHold(p.y || 1)} className="fdot-g">
                <circle className={`fdot ${p.y === hold ? 'on' : ''}`} cx={X(p.y)} cy={Y(p.v)} r={p.y === hold ? 8 : 5} />
                <text className="tick" x={X(p.y)} y={H - 12} textAnchor="middle">{p.y === 0 ? 'now' : `+${p.y}`}</text>
              </g>
            ))}
          </svg>
          <div className="range range-slim">
            <div className="range-head">
              <label>Driving per year</label>
              <span className="range-num"><b>{perYear.toLocaleString('en-US')}</b><em>km</em></span>
            </div>
            <input className="slider" type="range" min="5000" max="30000" step="1000" value={perYear} style={{ '--p': `${((perYear - 5000) / 25000) * 100}%` }} aria-label="Kilometres driven per year" onChange={(e) => setPerYear(Number(e.target.value))} />
          </div>
        </div>

        <div className="panel hold-panel">
          <h3 className="panel-title">If you keep it for</h3>
          <div className="range">
            <div className="range-head"><label>Years</label><span className="range-num"><b>{hold}</b><em>{hold === 1 ? 'year' : 'years'}</em></span></div>
            <input className="slider" type="range" min="1" max="10" step="1" value={hold} style={{ '--p': `${((hold - 1) / 9) * 100}%` }} aria-label="Years to keep" onChange={(e) => setHold(Number(e.target.value))} />
          </div>
          <div className="coin-row">
            <div className="coin" aria-hidden="true"><i className="coin-face">Rs</i><i className="coin-edge" /><i className="coin-face back">Rs</i></div>
            <div>
              <p className="big">{lakh(at.v)} <small>lakh</small></p>
              <p className="muted">{pkr(at.v)}</p>
            </div>
          </div>
          <p className="verdict-line">You would lose <b className="down">{lakh(lost)} lakh</b> ({pct.toFixed(0)}%), about <b>{lakh(lost / hold)} lakh</b> a year.</p>
        </div>
      </div>
    </Section>
  )
}
