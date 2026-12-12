import { useCallback, useRef } from 'react'

// Pointer-driven 3D tilt: writes --rx / --ry / --gx / --gy CSS variables.
export function useTilt(max = 10) {
  const ref = useRef(null)
  const onPointerMove = useCallback(
    (e) => {
      const el = ref.current
      if (!el || e.pointerType === 'touch') return
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.setProperty('--ry', `${(x * max).toFixed(2)}deg`)
      el.style.setProperty('--rx', `${(-y * max).toFixed(2)}deg`)
      el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`)
      el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`)
    },
    [max],
  )
  const onPointerLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    ;['--rx', '--ry'].forEach((p) => el.style.setProperty(p, '0deg'))
  }, [])
  return { ref, onPointerMove, onPointerLeave }
}
