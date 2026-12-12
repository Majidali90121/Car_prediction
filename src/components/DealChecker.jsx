import { useState } from 'react'
import Section from './Section.jsx'
import { lakh, signed } from '../lib/format.js'

const BANDS = [
  { max: -10, key: 'bargain', title: 'Bargain', text: 'Well below the model price. Check for accident history or hidden faults before you celebrate.' },
  { max: 7, key: 'fair', title: 'Fair deal', text: 'Close to what the model expects. A little haggling should still help.' },
  { max: 20, key: 'high', title: 'A bit high', text: 'Above the estimate. Negotiate hard or ask what justifies the premium.' },
  { max: Infinity, key: 'over', title: 'Overpriced', text: 'Far above the estimate. Walk away unless the car has something very special.' },
]

export default function DealChecker({ price, car }) {
  const [ask, setAsk] = useState('')
  const asked = parseFloat(ask)
  const valid = Number.isFinite(asked) && asked > 0
  const diff = valid && price > 0 ? ((asked - price) / price) * 100 : 0
  const band = valid ? BANDS.find((b) => diff <= b.max) : null
  const deg = valid ? Math.max(-84, Math.min(84, ((diff + 30) / 70) * 168 - 84)) : -90

  return (
    <Section id="deal" eyebrow="Deal check" title="Is the asking price fair?" lead={`Type the seller's price for this ${car.model} and compare it with the model's estimate.`}>
      <div className="deal-grid">
        <div className="panel deal-input">
          <label htmlFor="ask">Asking price (lakh PKR)</label>
          <div className="ask-field">
            <input id="ask" type="number" inputMode="decimal" min="0" step="0.1" placeholder={lakh(price)} value={ask} onChange={(e) => setAsk(e.target.value)} />
            <span>lakh</span>
          </div>
          <div className="quick">
            <button className="chip-btn" onClick={() => setAsk(lakh(price * 0.9))}>10% under</button>
            <button className="chip-btn" onClick={() => setAsk(lakh(price))}>At estimate</button>
            <button className="chip-btn" onClick={() => setAsk(lakh(price * 1.15))}>15% over</button>
          </div>
          <ul className="tips">
            <li><span>Open your offer near</span><b>{lakh(price * 0.93)} lakh</b></li>
            <li><span>Model estimate</span><b>{lakh(price)} lakh</b></li>
            <li><span>Walk away above</span><b>{lakh(price * 1.1)} lakh</b></li>
          </ul>
        </div>
        <div className={`panel gauge-panel ${band ? `v-${band.key}` : ''}`}>
          <div className="gauge">
            <div className="gauge-arc" />
            <div className="needle" style={{ '--deg': `${deg}deg` }} />
            <div className="hub" />
          </div>
          {band ? (
            <>
              <p className="verdict">{band.title} <small>{signed(diff, 1)}% vs estimate</small></p>
              <p className="muted">{band.text}</p>
            </>
          ) : (
            <p className="muted center">Enter an asking price to see the verdict.</p>
          )}
        </div>
      </div>
    </Section>
  )
}
