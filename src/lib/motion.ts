import type { Variants, Transition } from 'framer-motion'

/* Shared easing curves — matched to the CSS tokens in index.css */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const
export const EASE_IN_OUT_QUART = [0.76, 0, 0.24, 1] as const

export const springSoft: Transition = { type: 'spring', stiffness: 260, damping: 30, mass: 0.9 }
export const springSnappy: Transition = { type: 'spring', stiffness: 420, damping: 34, mass: 0.7 }

/** Viewport config used by every scroll-reveal on the page. */
export const viewportOnce = { once: true, amount: 0.25, margin: '0px 0px -8% 0px' } as const

type Dir = 'up' | 'down' | 'left' | 'right' | 'none'

const offsetFor = (dir: Dir, distance: number) => {
  switch (dir) {
    case 'up':
      return { y: distance, x: 0 }
    case 'down':
      return { y: -distance, x: 0 }
    case 'left':
      return { x: distance, y: 0 }
    case 'right':
      return { x: -distance, y: 0 }
    default:
      return { x: 0, y: 0 }
  }
}

/**
 * Directional fade+slide. `reduce` collapses it to a pure cross-fade so the
 * information still arrives for users who opt out of motion.
 */
export function fadeIn(dir: Dir = 'up', distance = 26, duration = 0.7, reduce = false): Variants {
  const off = reduce ? { x: 0, y: 0 } : offsetFor(dir, distance)
  return {
    hidden: { opacity: 0, ...off },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: reduce ? 0.2 : duration, ease: EASE_OUT_EXPO },
    },
  }
}

export function scaleIn(from = 0.94, duration = 0.7, reduce = false): Variants {
  return {
    hidden: { opacity: 0, scale: reduce ? 1 : from },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: reduce ? 0.2 : duration, ease: EASE_OUT_EXPO },
    },
  }
}

/* A clip-path wipe once lived here. Browsers normalise
   `inset(0% 0% 100% 0%)` down to three components, leaving the animation
   library nothing to interpolate against the four-component target, so the
   element stayed stuck hidden. See <ImageReveal /> for the panel-based wipe
   that replaced it. */

/** Parent container that staggers its children. */
export function stagger(staggerChildren = 0.07, delayChildren = 0): Variants {
  return {
    hidden: {},
    show: { transition: { staggerChildren, delayChildren } },
  }
}

/** Per-word / per-letter reveal used by <TextReveal />. */
export function textChild(reduce = false): Variants {
  return {
    hidden: { opacity: 0, y: reduce ? 0 : '0.62em', rotate: reduce ? 0 : 2 },
    show: {
      opacity: 1,
      y: '0em',
      rotate: 0,
      transition: { duration: reduce ? 0.2 : 0.78, ease: EASE_OUT_EXPO },
    },
  }
}

export const hoverLift = {
  rest: { y: 0 },
  hover: { y: -8, transition: { duration: 0.35, ease: EASE_OUT_EXPO } },
}
