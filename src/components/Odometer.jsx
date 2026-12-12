import { clamp } from '../lib/format.js'

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

// Each digit is a real 3D drum (10 faces on a cylinder) that rolls to the new value.
function Drum({ digit }) {
  return (
    <span className="drum">
      <span className="drum-in" style={{ '--v': digit }}>
        {DIGITS.map((n) => (
          <b key={n} style={{ '--n': n }}>
            {n}
          </b>
        ))}
      </span>
    </span>
  )
}

export default function Odometer({ value, ints = 2, decs = 2, label }) {
  const max = 10 ** ints - 0.01
  const text = clamp(value, 0, max).toFixed(decs).padStart(ints + decs + 1, '0')
  return (
    <span className="odo" role="img" aria-label={label || text}>
      {text.split('').map((ch, i) =>
        ch === '.' ? (
          <span key={i} className="odo-dot">.</span>
        ) : (
          <Drum key={i} digit={Number(ch)} />
        ),
      )}
    </span>
  )
}
