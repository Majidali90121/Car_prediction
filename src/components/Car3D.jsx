import Box3D from './Box3D.jsx'

const WHEELS = [
  [56, 22, 45],
  [-56, 22, 45],
  [56, 22, -45],
  [-56, 22, -45],
]

function Wheel({ x, y, z }) {
  return (
    <div className="wheel" style={{ transform: `translate3d(${x}px,${y}px,${z}px)` }}>
      <div className="wheel-spin">
        {[-6, -3, 0, 3, 6].map((t) => (
          <i key={t} className="tire" style={{ transform: `translateZ(${t}px)` }} />
        ))}
        {[-7.5, 7.5].map((t) => (
          <i key={t} className="rim" style={{ transform: `translateZ(${t}px)` }} />
        ))}
      </div>
    </div>
  )
}

// A drivable-looking toy car built only from CSS 3D boxes and discs.
export default function Car3D({ color = '#ff5b1f', className = '' }) {
  return (
    <div className={`car ${className}`} style={{ '--car': color }} aria-hidden="true">
      <div className="car-rig">
        <div className="platform" />
        <Box3D className="car-body" w={176} h={34} d={82} style={{ transform: 'translate3d(0,4px,0)' }} />
        <Box3D className="car-hood" w={44} h={12} d={80} style={{ transform: 'translate3d(66px,-16px,0)' }} />
        <Box3D className="car-boot" w={32} h={12} d={80} style={{ transform: 'translate3d(-72px,-16px,0)' }} />
        <Box3D className="car-cabin" w={92} h={30} d={76} style={{ transform: 'translate3d(-8px,-28px,0)' }} />
        {[-26, 26].map((z) => (
          <Box3D key={`h${z}`} className="lamp lamp-head" w={4} h={9} d={16} style={{ transform: `translate3d(89px,-2px,${z}px)` }} />
        ))}
        {[-26, 26].map((z) => (
          <Box3D key={`t${z}`} className="lamp lamp-tail" w={4} h={9} d={16} style={{ transform: `translate3d(-89px,-2px,${z}px)` }} />
        ))}
        <Box3D className="car-spoiler" w={8} h={4} d={70} style={{ transform: 'translate3d(-84px,-24px,0)' }} />
        {WHEELS.map(([x, y, z]) => (
          <Wheel key={`${x}${z}`} x={x} y={y} z={z} />
        ))}
        <div className="car-glow" />
      </div>
    </div>
  )
}
