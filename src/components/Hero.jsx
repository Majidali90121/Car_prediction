import { useRef } from 'react'
import Car3D from './Car3D.jsx'
import { MODELS } from '../lib/model.js'

export default function Hero({ coef, source }) {
  const stage = useRef(null)
  const move = (e) => {
    const el = stage.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    el.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const reset = () => {
    stage.current?.style.setProperty('--px', 0)
    stage.current?.style.setProperty('--py', 0)
  }
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow pop" style={{ '--d': '.1s' }}>Used-car price intelligence</span>
          <h1>
            <span className="hl" style={{ '--d': '.2s' }}>What is your</span>
            <span className="hl grad" style={{ '--d': '.35s' }}>gaadi</span>
            <span className="hl" style={{ '--d': '.5s' }}>really worth?</span>
          </h1>
          <p className="lead pop" style={{ '--d': '.7s' }}>
            Spin the 3D model dial, set the age and mileage, and watch a real regression model price your car in
            lakh PKR. Then explore why, what happens next year, and whether an asking price is fair.
          </p>
          <div className="cta pop" style={{ '--d': '.85s' }}>
            <a className="btn btn-primary" href="#studio">Price my car <span className="arrow">&rarr;</span></a>
            <a className="btn btn-ghost" href="#deal">Check a deal</a>
          </div>
          <dl className="stats pop" style={{ '--d': '1s' }}>
            <div><dt>{MODELS.length}</dt><dd>car models</dd></div>
            <div><dt>{Math.abs(coef.age).toFixed(2)}</dt><dd>lakh lost per year</dd></div>
            <div><dt>{source === 'live' ? 'Live' : 'Demo'}</dt><dd>{source === 'live' ? 'API predictions' : 'offline mode'}</dd></div>
          </dl>
        </div>

        <div className="stage" ref={stage} onPointerMove={move} onPointerLeave={reset}>
          <div className="stage-3d">
            <Car3D className="car--hero" />
            <span className="orbit o1"><i>Age</i></span>
            <span className="orbit o2"><i>Mileage</i></span>
            <span className="orbit o3"><i>Fuel</i></span>
            <span className="orbit o4"><i>Model</i></span>
          </div>
          <span className="chip chip-a">&minus;{Math.abs(coef.age).toFixed(2)} lakh / year</span>
          <span className="chip chip-b">&minus;{Math.abs(coef.kmk * 10).toFixed(2)} lakh / 10k km</span>
        </div>
      </div>

      <div className="roadway" aria-hidden="true">
        <div className="road-line" />
        <div className="roller"><i className="tire-big" /></div>
        <div className="roller r2"><i className="tire-big" /></div>
      </div>
    </section>
  )
}
