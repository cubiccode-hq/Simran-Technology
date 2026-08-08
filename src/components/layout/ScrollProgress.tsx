import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin amber bar pinned to the top of the viewport tracking page progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-100 h-[3px] origin-left bg-linear-to-r from-azure-600 via-brand-500 to-crane-500"
    />
  )
}
