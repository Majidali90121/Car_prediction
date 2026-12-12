import { useReveal } from '../hooks/useReveal.js'

export default function Section({ id, eyebrow, title, lead, children, className = '' }) {
  const ref = useReveal()
  return (
    <section id={id} className={`section ${className}`}>
      <div ref={ref} className="wrap reveal">
        <header className="section-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
