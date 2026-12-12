import { useState } from 'react'
import Section from './Section.jsx'
import { MODELS, priceAt } from '../lib/model.js'
import { lakh } from '../lib/format.js'

const W = 640
const H = 330
const M = { l: 42, r: 30, t: 16, b: 40 }

function LineChart({ title, xKey, xMax, step, fmt, ticks, car, coef, mode, onPick, price }) {
  const [hx, setHx] = useState(null)
  const xs = []
  for (let x = 0; x <= xMax; x += step) xs.push(x)
  const list = mode === 'one' ? MODELS.filter((m) => m.id === car.model) : MODELS
  const series = list.map((m) => ({ m, pts: xs.map((x) => [x, priceAt(coef, car, { model: m.id, [xKey]: x })]) }))
  const top = Math.max(5, Math.ceil(Math.max(...series.flatMap((s) => s.pts.map((p) => p[1]))) / 5) * 5)
  const X = (v) => M.l + (v / xMax) * (W - M.l - M.r)
  const Y = (v) => M.t + (1 - v / top) * (H - M.t - M.b)
  const path = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')
  const locate = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const v = ((e.clientX - r.left) / r.width * W - M.l) / (W - M.l - M.r) * xMax
    return Math.min(xMax, Math.max(0, Math.round(v / step) * step))
  }
  const grid = []
  for (let g = 0; g <= top; g += 5) grid.push(g)
  const cur = car[xKey]
  const tipLeft = hx === null ? 0 : (X(hx) / W) * 100

  return (
    <div className="panel chart-panel trend">
      <div className="chart-head">
        <h3 className="panel-title">{title}</h3>
        <span className="hint">other inputs held at your values</span>
      </div>
      <div className="chart-box">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="chart"
          role="img"
          aria-label={title}
          onPointerMove={(e) => setHx(locate(e))}
          onPointerLeave={() => setHx(null)}
          onClick={(e) => onPick(locate(e))}
        >
          {grid.map((g) => (
            <g key={g}>
              <line className="grid" x1={M.l} x2={W - M.r} y1={Y(g)} y2={Y(g)} />
              <text className="tick" x={M.l - 8} y={Y(g) + 4} textAnchor="end">{g}</text>
            </g>
          ))}
          {ticks.map((t) => (
            <text key={t} className="tick" x={X(t)} y={H - 16} textAnchor="middle">{fmt(t)}</text>
          ))}
          {series.map(({ m, pts }, i) => (
            <path key={m.id} className={`line ${m.id === car.model ? 'sel' : ''}`} d={path(pts)} stroke={m.color} style={{ '--i': i }} />
          ))}
          <line className="now" x1={X(cur)} x2={X(cur)} y1={M.t} y2={H - M.b} />
          <circle className="now-dot" cx={X(cur)} cy={Y(Math.max(0, price))} r="8" />
          {hx !== null && <line className="scrub" x1={X(hx)} x2={X(hx)} y1={M.t} y2={H - M.b} />}
        </svg>
        {hx !== null && (
          <div className="tip" style={{ left: `${Math.min(70, Math.max(2, tipLeft - 10))}%` }}>
            <b>{fmt(hx)}</b>
            {series
              .map(({ m, pts }) => [m, pts[hx / step][1]])
              .sort((a, b) => b[1] - a[1])
              .map(([m, v]) => (
                <span key={m.id}><i style={{ background: m.color }} />{m.id}<em>{lakh(v)}</em></span>
              ))}
          </div>
        )}
      </div>
      <div className="legend">
        {list.map((m) => (
          <span key={m.id}><i style={{ background: m.color }} />{m.id}</span>
        ))}
      </div>
    </div>
  )
}

export default function Trends({ car, coef, setCar, price }) {
  const [mode, setMode] = useState('all')
  return (
    <Section id="trends" eyebrow="Trends" title="How age and mileage move the price" lead="Every line is a car model and the glowing dot is your car. Hover to scrub through values, click to move your car to that point.">
      <div className="seg" role="tablist" aria-label="Which lines to show">
        <button className={mode === 'all' ? 'on' : ''} onClick={() => setMode('all')}>All models</button>
        <button className={mode === 'one' ? 'on' : ''} onClick={() => setMode('one')}>Selected model only</button>
      </div>
      <div className="trend-grid">
        <LineChart title="Price vs. age" xKey="age" xMax={20} step={1} ticks={[0, 5, 10, 15, 20]} fmt={(v) => `${v} yr`} car={car} coef={coef} mode={mode} price={price} onPick={(age) => setCar((c) => ({ ...c, age }))} />
        <LineChart title="Price vs. mileage" xKey="km" xMax={300000} step={10000} ticks={[0, 75000, 150000, 225000, 300000]} fmt={(v) => `${Math.round(v / 1000)}k km`} car={car} coef={coef} mode={mode} price={price} onPick={(km) => setCar((c) => ({ ...c, km }))} />
      </div>
    </Section>
  )
}
