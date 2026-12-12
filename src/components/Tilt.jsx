import { useTilt } from '../hooks/useTilt.js'

export default function Tilt({ as: Tag = 'div', max = 10, className = '', children, ...rest }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt(max)
  return (
    <Tag ref={ref} className={`tilt ${className}`} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} {...rest}>
      {children}
    </Tag>
  )
}
