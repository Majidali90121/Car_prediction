import Section from './Section.jsx'
import Breakdown from './Breakdown.jsx'
import Compare3D from './Compare3D.jsx'
import CoefTable from './CoefTable.jsx'

export default function Insights({ car, coef, setCar, price }) {
  return (
    <Section id="insights" eyebrow="Explainability" title="Why this price?" lead="The estimate is built step by step: start from the base price, then add or subtract the effect of each feature.">
      <div className="insight-grid">
        <Breakdown car={car} coef={coef} />
        <Compare3D car={car} coef={coef} price={price} onPick={(model) => setCar((c) => ({ ...c, model }))} />
      </div>
      <CoefTable car={car} coef={coef} />
    </Section>
  )
}
