import { useState } from 'react'
import Section from './Section.jsx'
import { signed } from '../lib/format.js'
import { MODELS } from '../lib/model.js'

const STEPS = [
  ['01', 'You choose', 'Model, age, mileage and fuel are sent to the FastAPI backend as one JSON request.'],
  ['02', 'The model calculates', 'Learned coefficients are multiplied by your inputs and added to a base price.'],
  ['03', 'You see why', 'Charts break the result into each feature, with trends and forecasts for context.'],
]

export default function HowItWorks({ coef }) {
  const [open, setOpen] = useState(null)
  const alto = coef.models.Alto
  return (
    <Section id="how" eyebrow="Under the hood" title="How the model works" lead="A multiple linear regression: the price is a base value plus a weighted sum of features. The numbers below are read live from the API.">
      <div className="formula panel">
        <span className="f-label">Price (lakh) =</span>
        <span className="f-chip base"><b>{(coef.intercept + alto).toFixed(2)}</b> base (Alto)</span>
        <span className="f-chip"><b>{signed(coef.age, 3)}</b> &times; Age</span>
        <span className="f-chip"><b>{signed(coef.kmk, 3)}</b> &times; Mileage (k km)</span>
        <span className="f-chip"><b>{signed(coef.cng, 3)}</b> &times; CNG</span>
        <span className="f-chip wide">+ model effect: {MODELS.filter((m) => m.id !== 'Alto').map((m) => `${m.id} ${signed(coef.models[m.id] - alto, 2)}`).join(' · ')}</span>
      </div>
      <div className="flip-row">
        {STEPS.map(([n, t, d], i) => (
          <button key={n} className={`flip ${open === i ? 'open' : ''}`} onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            <span className="flip-in">
              <span className="flip-face front"><b>{n}</b><strong>{t}</strong><em>Tap to flip</em></span>
              <span className="flip-face back"><strong>{t}</strong><span>{d}</span></span>
            </span>
          </button>
        ))}
      </div>
    </Section>
  )
}
