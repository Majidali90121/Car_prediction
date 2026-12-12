import { useEffect, useState } from 'react'
import { MODELS } from '../lib/model.js'
import { signed } from '../lib/format.js'

const N = MODELS.length

export default function ModelCarousel({ value, onChange, coef }) {
  const idx = Math.max(0, MODELS.findIndex((m) => m.id === value))
  const [turn, setTurn] = useState(idx)

  // Keep a cumulative turn so the ring always takes the shortest path.
  useEffect(() => {
    setTurn((t) => {
      const cur = ((t % N) + N) % N
      let d = idx - cur
      if (d > N / 2) d -= N
      if (d < -N / 2) d += N
      return t + d
    })
  }, [idx])

  const go = (d) => onChange(MODELS[(((idx + d) % N) + N) % N].id)
  const onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') (e.preventDefault(), go(1))
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') (e.preventDefault(), go(-1))
  }

  return (
    <div className="carousel" role="listbox" aria-label="Car model" tabIndex={0} onKeyDown={onKey}>
      <div className="ring" style={{ '--turn': turn, '--step': `${360 / N}deg` }}>
        {MODELS.map((m, i) => {
          const vs = (coef.models[m.id] ?? 0) - coef.models.Alto
          return (
            <button
              key={m.id}
              role="option"
              aria-selected={i === idx}
              tabIndex={-1}
              className={`mcard ${i === idx ? 'on' : ''}`}
              style={{ '--i': i, '--c': m.color }}
              onClick={() => onChange(m.id)}
            >
              <span className="orb" />
              <small>{m.tag}</small>
              <strong>{m.id}</strong>
              <em>{m.blurb}</em>
              <span className="mcard-delta">{i === 0 || m.id === 'Alto' ? 'Baseline' : `${signed(vs, 1)} lakh vs Alto`}</span>
            </button>
          )
        })}
      </div>
      <div className="car-nav">
        <button className="round-btn" onClick={() => go(-1)} aria-label="Previous model">&#8249;</button>
        <span className="car-nav-label">{idx + 1} / {N} &middot; drag the dial or use arrow keys</span>
        <button className="round-btn" onClick={() => go(1)} aria-label="Next model">&#8250;</button>
      </div>
    </div>
  )
}
