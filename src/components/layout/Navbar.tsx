import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { company, navLinks } from '@/data/company'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { asset, cn, scrollToId, telHref } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

const SECTION_IDS = navLinks.map((l) => l.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(SECTION_IDS as unknown as string[])
  const reduce = !!useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    window.setTimeout(() => scrollToId(id), open ? 180 : 0)
  }

  return (
    <>
      <a
        href="#products"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('products')
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:rounded-full focus:bg-azure-600 focus:px-5 focus:py-3 focus:font-medium focus:text-white"
      >
        Skip to product catalog
      </a>

      <motion.header
        initial={reduce ? false : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-90 py-2.5"
      >
        <nav
          aria-label="Primary"
          className="container-x glass-strong flex max-w-344! items-center justify-between gap-4 rounded-full py-2.5 pr-2.5 pl-4 elev-2 sm:pl-5"
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              go('home')
            }}
            className="group flex shrink-0 items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure-600"
            aria-label={`${company.name} — home`}
          >
            <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-ink-950/8 bg-white p-1 elev-1 transition-transform duration-(--duration-ui) group-hover:scale-105 sm:size-11">
              <img
                src={asset('loadlift-logo.webp')}
                alt=""
                width={904}
                height={648}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="font-display text-[0.95rem] font-bold tracking-tight text-ink-950 sm:text-base">
                SIMRAN <span className="text-azure-600">TECHNOLOGY</span>
              </span>
              <span className="tech-label mt-1 hidden text-brand-800 xs:block">
                {company.descriptor}
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      go(link.id)
                    }}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative inline-flex h-10 items-center rounded-full px-4 text-[0.9375rem] font-medium',
                      'transition-colors duration-(--duration-hover)',
                      'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600',
                      isActive ? 'text-white' : 'text-ink-600 hover:text-ink-950',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-azure-600"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={telHref(company.phoneRaw)}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-ink-700 transition-colors duration-(--duration-hover) hover:text-azure-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600 xl:inline-flex"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span className="tabular">{company.phone}</span>
            </a>

            <Button
              size="sm"
              variant="primary"
              className="hidden sm:inline-flex"
              onClick={() => go('contact')}
            >
              Request a Quote
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-full border border-ink-950/12 bg-white/80 text-ink-900 transition-colors duration-(--duration-hover) hover:border-azure-600/50 hover:bg-azure-50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600 lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-89 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink-950/35 backdrop-blur-md"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="panel absolute inset-x-4 top-24 p-3 elev-2"
            >
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.045, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        go(link.id)
                      }}
                      className={cn(
                        'flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium',
                        'transition-colors duration-(--duration-hover)',
                        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-azure-600',
                        active === link.id
                          ? 'bg-azure-50 text-azure-700'
                          : 'text-ink-700 hover:bg-paper-100 hover:text-ink-950',
                      )}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-3 grid gap-2 border-t border-ink-950/8 pt-3">
                <Button variant="primary" size="md" onClick={() => go('contact')} className="w-full">
                  Request a Quote
                </Button>
                <a
                  href={telHref(company.phoneRaw)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-950/12 px-5 py-3 font-medium text-ink-800 transition-colors duration-(--duration-hover) hover:border-azure-600/50 hover:text-azure-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  <span className="tabular">{company.phone}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
