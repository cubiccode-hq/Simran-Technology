import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import { ArrowUp, Phone, Mail, MessageCircle, Plus } from 'lucide-react'
import { company } from '@/data/company'
import { telHref, waHref, cn } from '@/lib/utils'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Bottom-right cluster: an expanding contact FAB plus a back-to-top button
 * that appears once the user has scrolled past the first viewport.
 */
export function FloatingActions() {
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)
  const { scrollY } = useScroll()
  const reduce = !!useReducedMotion()

  useMotionValueEvent(scrollY, 'change', (v) => setPast(v > 700))

  const toTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis
    if (lenis) lenis.scrollTo(0, { duration: 1.3 })
    else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  const actions = [
    {
      label: `Call ${company.contactPerson}`,
      short: 'Call',
      href: telHref(company.phoneRaw),
      icon: Phone,
      className: 'bg-brand-500 text-ink-950 hover:bg-brand-400',
    },
    {
      label: 'Chat on WhatsApp',
      short: 'WhatsApp',
      href: waHref(company.phoneRaw, `Hello ${company.name}, I would like an enquiry about your cranes.`),
      icon: MessageCircle,
      className: 'bg-[#25D366] text-[#05300f] hover:brightness-110',
    },
    {
      label: `Email ${company.email}`,
      short: 'Email',
      href: `mailto:${company.email}`,
      icon: Mail,
      className: 'bg-azure-600 text-white hover:bg-azure-500',
    },
  ]

  return (
    <div className="fixed right-4 bottom-4 z-95 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Back to top */}
      <AnimatePresence>
        {past && (
          <motion.button
            type="button"
            onClick={toTop}
            initial={{ opacity: 0, scale: 0.6, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 12 }}
            transition={{ duration: 0.32, ease: EASE }}
            whileHover={reduce ? undefined : { y: -3 }}
            aria-label="Back to top"
            className="grid size-11 place-items-center rounded-full border border-ink-950/10 bg-white text-ink-700 elev-2 transition-colors duration-(--duration-hover) hover:border-azure-600 hover:bg-azure-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
          >
            <ArrowUp className="size-[1.15rem]" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanding contact actions */}
      <div className="flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {open &&
            actions.map((a, i) => (
              <motion.a
                key={a.short}
                href={a.href}
                target={a.href.startsWith('http') ? '_blank' : undefined}
                rel={a.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, scale: 0.5, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 16 }}
                transition={{ duration: 0.3, ease: EASE, delay: i * 0.05 }}
                className="group flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
                aria-label={a.label}
              >
                <span className="tech-label rounded-full border border-ink-950/10 bg-white px-3 py-1.5 text-ink-800 elev-1 opacity-0 transition-opacity duration-(--duration-ui) group-hover:opacity-100 group-focus-visible:opacity-100 max-sm:opacity-100">
                  {a.short}
                </span>
                <span
                  className={cn(
                    'grid size-12 place-items-center rounded-full transition-all duration-300 elev-1',
                    a.className,
                  )}
                >
                  <a.icon className="size-5" aria-hidden="true" />
                </span>
              </motion.a>
            ))}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close contact options' : 'Open contact options'}
          whileHover={reduce ? undefined : { scale: 1.06 }}
          whileTap={reduce ? undefined : { scale: 0.94 }}
          className="relative grid size-14 place-items-center rounded-full bg-brand-500 text-ink-950 elev-glow focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
        >
          {!reduce && !open && (
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-500/50"
            />
          )}
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className="relative z-10"
          >
            <Plus className="size-6" aria-hidden="true" />
          </motion.span>
        </motion.button>
      </div>
    </div>
  )
}
