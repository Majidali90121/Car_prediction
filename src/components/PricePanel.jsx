import Car3D from './Car3D.jsx'
import Odometer from './Odometer.jsx'
import Tilt from './Tilt.jsx'
import { MODELS } from '../lib/model.js'
import { lakh, pkr, signed } from '../lib/format.js'

export default function PricePanel({ car, price, coef, source, busy, onSave, onShare, onReset, notice }) {
  const color = MODELS.find((m) => m.id === car.model)?.color
  const vsAlto = (coef.models[car.model] ?? 0) - coef.models.Alto
  return (
    <Tilt className="price-card" max={6}>
      <div className="price-top">
        <h3>Estimated price</h3>
        <span className={`pill pill-${source === 'live' ? 'live' : 'offline'} ${busy ? 'busy' : ''}`}>
          <i /> {source === 'live' ? 'Live' : source === 'offline' ? 'Offline' : '...'}
        </span>
      </div>
      <div className="price-stage">
        <Car3D color={color} className="car--mini" />
      </div>
      <div className="price-num">
        <Odometer value={price} label={`${lakh(price)} lakh`} />
        <span className="unit">lakh PKR</span>
      </div>
      <p className="price-pkr">&asymp; {pkr(price)}</p>
      <p className="price-vs">
        vs an Alto of the same age &amp; mileage:{' '}
        <b className={vsAlto >= 0 ? 'up' : 'down'}>{signed(vsAlto)} lakh</b>
      </p>
      <ul className="drivers">
        <li><span>Each extra year</span><b className="down">{signed(coef.age)} lakh</b></li>
        <li><span>Every extra 10,000 km</span><b className="down">{signed(coef.kmk * 10)} lakh</b></li>
        <li><span>Adding a CNG kit</span><b className={coef.cng >= 0 ? 'up' : 'down'}>{signed(coef.cng)} lakh</b></li>
      </ul>
      {notice && <p className="notice">{notice}</p>}
      <div className="price-actions">
        <button className="btn btn-primary sm" onClick={onSave}>+ Save to garage</button>
        <button className="btn btn-ghost sm" onClick={onShare}>Copy link</button>
        <button className="btn btn-ghost sm" onClick={onReset}>Reset</button>
      </div>
      <p className="fine">Estimates come from a linear regression model; values outside typical ages and mileages are less reliable.</p>
    </Tilt>
  )
}
