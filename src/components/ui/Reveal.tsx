import type { ReactNode, ElementType } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeIn, scaleIn, stagger, viewportOnce } from '@/lib/motion'
import { cn } from '@/lib/utils'

type RevealKind = 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Direction / style of the entrance. */
  kind?: RevealKind
  delay?: number
  duration?: number
  distance?: number
  as?: ElementType
  /** Re-run every time it enters the viewport. */
  repeat?: boolean
}

/**
 * Scroll-triggered entrance. Uses IntersectionObserver under the hood
 * (framer-motion's `whileInView`) and degrades to a cross-fade when the user
 * prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  kind = 'up',
  delay = 0,
  duration = 0.7,
  distance = 26,
  as = 'div',
  repeat = false,
}: RevealProps) {
  const reduce = !!useReducedMotion()
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div

  const variants =
    kind === 'scale'
      ? scaleIn(0.94, duration, reduce)
      : fadeIn(kind === 'fade' ? 'none' : kind, distance, duration, reduce)

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={repeat ? { amount: 0.25 } : viewportOnce}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  )
}

interface StaggerProps {
  children: ReactNode
  className?: string
  gap?: number
  delay?: number
  as?: ElementType
}

/** Parent that reveals its <Reveal.Item> children in sequence. */
export function StaggerGroup({ children, className, gap = 0.07, delay = 0, as = 'div' }: StaggerProps) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div
  return (
    <MotionTag
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </MotionTag>
  )
}

interface ItemProps {
  children: ReactNode
  className?: string
  kind?: RevealKind
  distance?: number
  duration?: number
  as?: ElementType
}

/** Child of <StaggerGroup>. Must not set its own `initial`/`whileInView`. */
export function StaggerItem({
  children,
  className,
  kind = 'up',
  distance = 22,
  duration = 0.65,
  as = 'div',
}: ItemProps) {
  const reduce = !!useReducedMotion()
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div
  const variants =
    kind === 'scale'
      ? scaleIn(0.95, duration, reduce)
      : fadeIn(kind === 'fade' ? 'none' : kind, distance, duration, reduce)

  return (
    <MotionTag className={cn(className)} variants={variants}>
      {children}
    </MotionTag>
  )
}
