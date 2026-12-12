import Section from './Section.jsx'
import ModelCarousel from './ModelCarousel.jsx'
import Controls from './Controls.jsx'
import PricePanel from './PricePanel.jsx'

export default function Studio(props) {
  const { car, setCar, coef } = props
  return (
    <Section id="studio" eyebrow="The studio" title="Build your car, see the price roll in" lead="Every change calls the prediction model. Pick a model on the 3D dial, then dial in age, mileage and fuel.">
      <div className="studio-grid">
        <div className="panel studio-left">
          <h3 className="panel-title">1 &middot; Choose a model</h3>
          <ModelCarousel value={car.model} onChange={(model) => setCar((c) => ({ ...c, model }))} coef={coef} />
          <h3 className="panel-title">2 &middot; Set the details</h3>
          <Controls car={car} setCar={setCar} />
        </div>
        <PricePanel {...props} />
      </div>
    </Section>
  )
}
