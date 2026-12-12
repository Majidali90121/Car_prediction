import Box3D from './Box3D.jsx'

const SHAPES = [
  ['cube', 54, '6%', '14%', 0.15, '18s'],
  ['ring', 90, '88%', '22%', 0.3, '22s'],
  ['cube', 34, '80%', '58%', 0.5, '14s'],
  ['ring', 60, '10%', '66%', 0.25, '26s'],
  ['cube', 70, '92%', '86%', 0.1, '20s'],
  ['ring', 44, '46%', '92%', 0.4, '16s'],
  ['cube', 26, '30%', '38%', 0.6, '12s'],
]

// Slow floating 3D shapes behind the page; the --sy scroll variable adds parallax.
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      {SHAPES.map(([kind, size, x, y, depth, dur], i) => (
        <div key={i} className="drift" style={{ left: x, top: y, '--depth': depth, '--dur': dur, '--s': `${size}px` }}>
          {kind === 'cube' ? <Box3D className="cube" w={size} h={size} d={size} /> : <span className="ring3d" />}
        </div>
      ))}
    </div>
  )
}
