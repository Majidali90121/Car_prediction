import { MODELS } from '../lib/model.js'
import { signed, lakh } from '../lib/format.js'

export default function CoefTable({ car, coef }) {
  const base = coef.intercept + coef.models.Alto
  const rows = [
    ['Base price (new Alto)', '—', '—', base],
    ['Car age (years)', car.age, coef.age, coef.age * car.age],
    ['Mileage (thousand km)', `${(car.km / 1000).toFixed(0)}k`, coef.kmk, coef.kmk * (car.km / 1000)],
    ['CNG kit (1 = yes)', car.cng ? 'Yes' : 'No', coef.cng, coef.cng * car.cng],
    ...MODELS.filter((m) => m.id !== 'Alto').map((m) => [
      `Model: ${m.id}`,
      car.model === m.id ? 'Yes' : 'No',
      coef.models[m.id] - coef.models.Alto,
      car.model === m.id ? coef.models[m.id] - coef.models.Alto : 0,
    ]),
  ]
  const total = rows.reduce((s, r) => s + r[3], 0)
  return (
    <div className="panel table-panel">
      <h3 className="panel-title">Every feature the model uses</h3>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Feature</th><th>Input</th><th>Coefficient</th><th>Effect (lakh)</th></tr></thead>
          <tbody>
            {rows.map(([f, i, c, e]) => (
              <tr key={f} className={f.endsWith(car.model) && i === 'Yes' ? 'hot' : ''}>
                <td>{f}</td>
                <td>{i}</td>
                <td>{typeof c === 'number' ? signed(c, 3) : c}</td>
                <td className={e === base ? '' : e > 0 ? 'up' : e < 0 ? 'down' : ''}>{e === base ? lakh(e) : signed(e)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><td colSpan="3">Total</td><td>{lakh(total)} lakh</td></tr></tfoot>
        </table>
      </div>
    </div>
  )
}
