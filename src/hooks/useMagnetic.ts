import { useEffect, useRef } from 'react'
import { useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

/**
 * Magnetic pointer attraction for buttons. Returns a ref plus motion values
 * to bind to a motion element. No-ops on touch devices and reduced motion.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.32, radius = 90) {
  const ref = useRef<T>(null)
  const reduce = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 260, damping: 20, mass: 0.6 })
  const y = useSpring(my, { stiffness: 260, damping: 20, mass: 0.6 })

  useEffect(() => {
    const el = ref.current
    if (!el || reduce) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)
      if (dist < r.width / 2 + radius) {
        mx.set(dx * strength)
        my.set(dy * strength)
      } else {
        mx.set(0)
        my.set(0)
      }
    }
    const onLeave = () => {
      mx.set(0)
      my.set(0)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [mx, my, radius, strength, reduce])

  return { ref, x, y }
}
