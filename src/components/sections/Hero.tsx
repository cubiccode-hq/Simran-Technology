import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowRight, BadgeCheck, MapPin } from 'lucide-react'
import { company, stats } from '@/data/company'
import { Button } from '@/components/ui/Button'
import { Counter } from '@/components/ui/Counter'
import { asset, scrollToId } from '@/lib/utils'

const EASE = [0.16, 1, 0.3, 1] as const

/** Dust drifting through the bay light. Derived from the index so the field
 *  never reshuffles between renders. */
const MOTES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 7.3 + 4) % 94}%`,
  top: `${(i * 13.7 + 10) % 80}%`,
  size: 2 + (i % 3),
  duration: 13 + (i % 5) * 3,
  delay: (i % 7) * 1.7,
}))

const chipVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = !!useReducedMotion()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '16%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, reduce ? 1 : 0])
  const hoistY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-18%'])

  return (
    <section
      ref={ref}
      id="home"
      aria-label="Simran Technology — cranes and components"
      /* Locked to the fold on desktop; allowed to grow on phones so a short
         viewport can never clip the call to action. */
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-paper pt-20 sm:pt-24 lg:h-[100svh]"
    >
      {/* ---------- Background photograph ---------- */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 -z-20">
        <img
          src={asset('hero-factory.webp')}
          alt="Overhead EOT cranes installed across an industrial fabrication bay"
          width={2200}
          height={1888}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Scrims. Deliberately lighter than a flat wash so the bay reads as a
          real scene — the two gradients multiply, so the copy corner still
          lands around 96% white while the right side sits near 68%. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-white/72 via-white/56 to-paper-50/92"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-white/88 via-white/60 to-white/22"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_88%_18%,rgba(245,160,45,0.18),transparent_62%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-40 mask-fade-b" />

      {/* Sunlight crawling across the bay */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 -z-10 w-[200%]"
          style={{
            background:
              'linear-gradient(102deg, transparent 38%, rgba(255,255,255,0.6) 47%, rgba(245,160,45,0.16) 53%, transparent 63%)',
          }}
          animate={{ x: ['-12%', '12%'] }}
          transition={{ duration: 19, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
      )}

      {/* Dust in the light */}
      {!reduce && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          {MOTES.map((m, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-brand-400/60 blur-[1px]"
              style={{ left: m.left, top: m.top, width: m.size, height: m.size }}
              animate={{ y: [0, -72], opacity: [0, 0.75, 0] }}
              transition={{ duration: m.duration, delay: m.delay, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>
      )}

      <div aria-hidden="true" className="grain absolute inset-0 -z-10" />

      {/* ---------- Content — absorbs whatever height the bands below leave ---------- */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex min-h-0 flex-1 items-center py-6 sm:py-8"
      >
        <div className="container-x w-full">
          {/* Copy column widened to 1.2fr so the headline holds two lines */}
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-8">
            {/* Copy column */}
            <div>
              {/* Credential chips — staggered in one at a time */}
              <motion.div
                initial={reduce ? false : 'hidden'}
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
                }}
                className="flex flex-wrap items-center gap-2"
              >
                <motion.span
                  variants={chipVariants}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-950/10 bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-ink-800 elev-1 backdrop-blur-sm"
                >
                  <BadgeCheck className="size-3.5 text-azure-600" aria-hidden="true" />
                  {company.certification}
                </motion.span>
                <motion.span
                  variants={chipVariants}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-950/10 bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-ink-800 elev-1 backdrop-blur-sm"
                >
                  <img
                    src={asset('make-in-india.webp')}
                    alt=""
                    width={629}
                    height={282}
                    className="h-3.5 w-auto"
                  />
                  {company.origin}
                </motion.span>
                <motion.span
                  variants={chipVariants}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-950/10 bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-ink-800 elev-1 backdrop-blur-sm"
                >
                  <MapPin className="size-3.5 text-azure-600" aria-hidden="true" />
                  Belgaum, Karnataka
                </motion.span>
              </motion.div>

              {/* Headline — two lines, each rising out of its own mask.
                  nowrap only from lg up, where the column is provably wide
                  enough; narrow screens are allowed to wrap naturally. */}
              <h1 className="mt-6 text-hero">
                {['Cranes & Components', 'built to lift'].map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-[0.08em]">
                    <motion.span
                      initial={reduce ? false : { y: '105%', rotate: 2 }}
                      animate={{ y: '0%', rotate: 0 }}
                      transition={{ duration: 1, ease: EASE, delay: 0.25 + i * 0.12 }}
                      className="block lg:whitespace-nowrap"
                    >
                      {i === 1 ? (
                        <>
                          built to <span className="text-shimmer-accent">lift</span>
                        </>
                      ) : (
                        line
                      )}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.62 }}
                className="mt-6 text-lead leading-[1.6] text-ink-600 measure-tight"
              >
                Electric wire rope hoists, EOT and gantry cranes, jib cranes, winches and crane
                components — manufactured in Belgaum to Indian Standards, installed across{' '}
                {stats[0].prefix}
                {stats[0].value} states.
              </motion.p>

              {/* CTA */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.74 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <Button
                  size="lg"
                  variant="primary"
                  magnetic
                  onClick={() => scrollToId('products')}
                  icon={
                    <ArrowRight className="size-[1.1rem] transition-transform duration-300 group-hover:translate-x-1" />
                  }
                >
                  Explore the catalog
                </Button>
              </motion.div>
            </div>

            {/* Product column — the crab hangs and sways from its rope line */}
            <motion.div
              style={{ y: hoistY }}
              initial={reduce ? false : { opacity: 0, scale: 0.9, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.15, ease: EASE, delay: 0.35 }}
              className="relative mx-auto hidden w-full max-w-lg lg:block"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(245,160,45,0.34),transparent_66%)] blur-2xl"
              />
              <motion.div
                animate={reduce ? undefined : { rotate: [-1.2, 1.2, -1.2] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
                /* Pivot near the top, where the unit would hang from its rails. */
                style={{ transformOrigin: '50% 10%' }}
              >
                <img
                  src={asset('crab.webp')}
                  alt="Wire rope double girder crab unit with rope drum, gearbox and hook block"
                  width={1037}
                  height={941}
                  fetchPriority="high"
                  decoding="async"
                  /* Capped against the fold so the render can never push the layout past 100svh. */
                  className="mx-auto max-h-[46vh] w-full animate-float object-contain drop-shadow-[0_30px_44px_rgba(13,32,64,0.22)]"
                  style={{ ['--float-duration' as string]: '9s' }}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

 

      {/* ---------- Stat cards — sat on the fold edge, translucent so the bay
           stays visible between them ---------- */}
      <div className="relative z-10 shrink-0 py-4 sm:py-5">
        <dl className="container-x grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduce ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.9 + i * 0.08 }}
              className="panel panel-lift group relative overflow-hidden bg-white/80 p-4 backdrop-blur-xl sm:p-5"
            >
              <span aria-hidden="true" className="edge-wipe rounded-t-card" />
              <dt className="tech-label text-brand-800">{s.context}</dt>
              <dd className="mt-1.5 font-display text-2xl font-bold text-azure-700 tabular sm:text-3xl">
                <Counter value={s.value} prefix={s.prefix} />
              </dd>
              <dd className="mt-0.5 text-[0.8125rem] leading-snug text-ink-600">{s.label}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
