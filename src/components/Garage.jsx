import Section from './Section.jsx'
import Tilt from './Tilt.jsx'
import { MODELS } from '../lib/model.js'
import { lakh, signed } from '../lib/format.js'

export default function Garage({ items, price, onLoad, onDelete, onClear }) {
  const best = items.length ? Math.max(...items.map((i) => i.price)) : 0
  return (
    <Section id="garage" eyebrow="Your garage" title="Save and compare cars" lead="Save any configuration while you shop, then compare them side by side. Cars are kept in this browser.">
      {items.length === 0 ? (
        <div className="panel empty"><div className="empty-cube" aria-hidden="true" /><p>Nothing saved yet. Press <b>Save to garage</b> in the studio.</p></div>
      ) : (
        <>
          <div className="garage-grid">
            {items.map((it) => {
              const color = MODELS.find((m) => m.id === it.car.model)?.color
              return (
                <Tilt key={it.id} className={`gcard ${it.price === best ? 'best' : ''}`} max={8} style={{ '--c': color }}>
                  {it.price === best && items.length > 1 && <span className="badge">Highest value</span>}
                  <strong>{it.car.model}</strong>
                  <span className="g-meta">{it.car.age} yr &middot; {it.car.km.toLocaleString('en-US')} km &middot; {it.car.cng ? 'CNG' : 'Petrol'}</span>
                  <span className="g-price">{lakh(it.price)}<small> lakh</small></span>
                  <span className="g-diff">{signed(it.price - price)} vs current</span>
                  <div className="g-actions">
                    <button className="chip-btn" onClick={() => onLoad(it.car)}>Load</button>
                    <button className="chip-btn danger" onClick={() => onDelete(it.id)} aria-label={`Remove ${it.car.model}`}>Remove</button>
                  </div>
                </Tilt>
              )
            })}
          </div>
          <button className="btn btn-ghost sm" onClick={onClear}>Clear garage</button>
        </>
      )}
    </Section>
  )
}
