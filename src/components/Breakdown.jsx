import { breakdown } from '../lib/model.js'
import { lakh, signed } from '../lib/format.js'

const W = 600
const H = 300
const M = { l: 40, r: 10, t: 18, b: 54 }

export default function Breakdown({ car, coef }) {
  const { steps, total } = breakdown(coef, car)
  let run = 0
  const bars = steps.map((s) => {
    const from = s.total ? 0 : run
    run = s.total ? s.delta : run + s.delta
    return { ...s, from, to: run }
  })
  bars.push({ key: 'total', label: 'Estimate', total: true, from: 0, to: total, delta: total, final: true })
  const moves = steps.filter((x) => !x.total)
  const drag = moves.filter((x) => x.delta < -0.005).sort((a, b) => a.delta - b.delta)[0]
  const boost = moves.filter((x) => x.delta > 0.005).sort((a, b) => b.delta - a.delta)[0]
  const hi = Math.max(5, ...bars.flatMap((b) => [b.from, b.to]))
  const lo = Math.min(0, ...bars.flatMap((b) => [b.from, b.to]))
  const top = Math.ceil(hi / 5) * 5
  const y = (v) => M.t + (1 - (v - lo) / (top - lo)) * (H - M.t - M.b)
  const slot = (W - M.l - M.r) / bars.length
  const bw = slot * 0.58
  const grid = []
  for (let g = Math.ceil(lo / 5) * 5; g <= top; g += 5) grid.push(g)

  return (
    <div className="panel chart-panel">
      <h3 className="panel-title">Price build-up (lakh PKR)</h3>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Waterfall chart of the price build-up">
        {grid.map((g) => (
          <g key={g}>
            <line className="grid" x1={M.l} x2={W - M.r} y1={y(g)} y2={y(g)} />
            <text className="tick" x={M.l - 8} y={y(g) + 4} textAnchor="end">{g}</text>
          </g>
        ))}
        {bars.map((b, i) => {
          const x = M.l + slot * i + (slot - bw) / 2
          const y1 = y(Math.max(b.from, b.to))
          const y2 = y(Math.min(b.from, b.to))
          const cls = b.final ? 'wf-final' : b.key === 'base' ? 'wf-base' : b.delta >= 0 ? 'wf-up' : 'wf-down'
          return (
            <g key={b.key} className="wf" style={{ '--i': i }}>
              <rect className={`wf-bar ${cls}`} x={x} y={y1} width={bw} height={Math.max(2, y2 - y1)} rx="6" />
              <text className="wf-val" x={x + bw / 2} y={y1 - 6} textAnchor="middle">
                {b.total ? lakh(b.delta) : signed(b.delta)}
              </text>
              <text className="wf-lab" x={x + bw / 2} y={H - 26} textAnchor="middle">{b.label.split(' ')[0]}</text>
              <text className="wf-lab sub" x={x + bw / 2} y={H - 11} textAnchor="middle">{b.label.split(' ').slice(1).join(' ')}</text>
            </g>
          )
        })}
      </svg>
      <div className="callouts">
        <div className="callout">
          Biggest drag on the price
          <b>{drag ? drag.label : '\u2014'} <span className="down">{drag ? signed(drag.delta) : ''}</span></b>
        </div>
        <div className="callout">
          Biggest boost
          <b>{boost ? boost.label : '\u2014'} <span className="up">{boost ? signed(boost.delta) : ''}</span></b>
        </div>
      </div>
    </div>
  )
}
