const FACES = ['front', 'back', 'left', 'right', 'top', 'bottom']

// A CSS cuboid: w = length (x), h = height (y), d = depth (z), all in px.
export default function Box3D({ w, h, d, className = '', style, children }) {
  return (
    <div className={`box ${className}`} style={{ '--w': w, '--h': h, '--d': d, ...style }}>
      {FACES.map((f) => (
        <i key={f} className={`face f-${f}`} />
      ))}
      {children}
    </div>
  )
}
