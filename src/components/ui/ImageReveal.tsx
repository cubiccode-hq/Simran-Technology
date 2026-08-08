import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE_OUT_EXPO, viewportOnce } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface ImageRevealProps {
  children: ReactNode
  className?: string
  /** Tailwind background class for the wipe panel — match the section behind it. */
  panelClassName?: string
  duration?: number
  delay?: number
}

/**
 * Wipe reveal for large imagery: a solid panel covering the content retracts
 * downward-to-up, so the picture appears to be uncovered.
 *
 * Implemented with a panel + `scaleY` rather than an animated `clip-path`:
 * browsers normalise `inset(0% 0% 100% 0%)` to three components, which leaves
 * nothing for the animation library to interpolate against the four-component
 * target, and the element stays stuck in its hidden state.
 */
export function ImageReveal({
  children,
  className,
  panelClassName = 'bg-paper-50',
  duration = 1,
  delay = 0,
}: ImageRevealProps) {
  const reduce = !!useReducedMotion()

  return (
    <motion.div
      className={cn('relative overflow-hidden', className)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, scale: reduce ? 1 : 1.04 },
          show: {
            opacity: 1,
            scale: 1,
            transition: { duration: reduce ? 0.25 : duration, ease: EASE_OUT_EXPO, delay },
          },
        }}
      >
        {children}
      </motion.div>

      {!reduce && (
        <motion.span
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0 z-10 origin-bottom', panelClassName)}
          variants={{
            hidden: { scaleY: 1 },
            show: {
              scaleY: 0,
              transition: { duration, ease: EASE_OUT_EXPO, delay },
            },
          }}
        />
      )}
    </motion.div>
  )
}
