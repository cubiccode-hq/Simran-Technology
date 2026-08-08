import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { useHasFinePointer } from '@/hooks/useMediaQuery'

/**
 * Custom two-part cursor: a precise dot plus a lagging ring that swells over
 * interactive elements. Desktop / fine-pointer only.
 */
export function Cursor() {
  const fine = useHasFinePointer()
  const reduce = !!useReducedMotion()
  const enabled = fine && !reduce

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 })

  const [hot, setHot] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return

    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)

      const t = e.target as HTMLElement | null
      setHot(Boolean(t?.closest('a, button, [role="button"], input, textarea, select, [data-cursor="hot"]')))
    }
    const leave = () => setVisible(false)

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-200 hidden lg:block">
      <motion.span
        className="absolute size-1.5 rounded-full bg-azure-600"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible ? 1 : 0, scale: hot ? 0 : 1 }}
        transition={{ duration: 0.18 }}
      />
      <motion.span
        className="absolute rounded-full border border-azure-600/70"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hot ? 44 : 26,
          height: hot ? 44 : 26,
          opacity: visible ? (hot ? 1 : 0.55) : 0,
          backgroundColor: hot ? 'rgba(11,95,165,0.10)' : 'rgba(11,95,165,0)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      />
    </div>
  )
}
