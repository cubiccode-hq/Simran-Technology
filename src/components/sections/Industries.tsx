import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import {
  Factory,
  HardHat,
  Ship,
  Warehouse,
  Mountain,
  FlaskConical,
  type LucideIcon,
} from 'lucide-react'
import { industries } from '@/data/company'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal'
import { asset } from '@/lib/utils'

const ICONS: Record<string, LucideIcon> = {
  'Steel & Heavy Fabrication': Factory,
  'Manufacturing & Process': FlaskConical,
  'Construction & Infrastructure': HardHat,
  'Ports, Yards & Logistics': Ship,
  'Warehousing & Storage': Warehouse,
  Mining: Mountain,
}

export function Industries() {
  const ref = useRef<HTMLElement>(null)
  const reduce = !!useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['8%', reduce ? '8%' : '-8%'])
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, reduce ? -3 : 3])
  const hoistY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-14%'])

  return (
    <section ref={ref} id="industries" className="relative overflow-hidden bg-paper section-y">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_84%_32%,rgba(11,95,165,0.09),transparent_62%)]"
      />

      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              kicker="Industries served"
              title="Where this equipment goes to work"
              highlight={['work']}
              description="Every sector below is drawn from the application lists printed against the products in the company manual."
            />

            <StaggerGroup gap={0.07} className="mt-12 grid gap-4 sm:grid-cols-2">
              {industries.map((ind) => {
                const Icon = ICONS[ind.title] ?? Factory
                return (
                  <StaggerItem key={ind.title} kind="up" distance={24}>
                    <article className="panel panel-lift group relative h-full overflow-hidden p-6">
                      <span aria-hidden="true" className="edge-wipe rounded-t-card" />

                      <div className="flex items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-azure-600/15 bg-azure-50 text-azure-600 transition-all duration-500 group-hover:bg-azure-600 group-hover:text-white">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <h3 className="text-[1.0625rem] leading-tight font-semibold">{ind.title}</h3>
                      </div>

                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {ind.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-md border border-ink-950/8 bg-paper-50 px-2.5 py-1.5 text-[0.8125rem] font-medium text-ink-600 transition-colors duration-(--duration-hover) group-hover:border-ink-950/12 group-hover:text-ink-800"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </StaggerItem>
                )
              })}
            </StaggerGroup>
          </div>

          {/* Parallax product stack */}
          <Reveal kind="right" duration={0.9} className="hidden lg:block">
            <motion.div style={{ y, rotate }} className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(245,160,45,0.2),transparent_66%)] blur-2xl"
              />
              <img
                src={asset('crane-goliath.webp')}
                alt="Goliath gantry crane installed over an outdoor fabrication yard"
                width={731}
                height={608}
                loading="lazy"
                decoding="async"
                className="relative w-full rounded-card border border-ink-950/10 object-cover elev-2"
              />
              <motion.img
                style={{ y: hoistY }}
                src={asset('hoist-chain.webp')}
                alt="Electric chain hoist"
                width={768}
                height={1100}
                loading="lazy"
                decoding="async"
                className="absolute -bottom-14 -left-12 w-28 drop-shadow-[0_20px_28px_rgba(13,32,64,0.3)] xl:-left-16 xl:w-36"
              />
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
