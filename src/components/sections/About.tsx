import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Factory, ShieldCheck, Wrench, Users } from 'lucide-react'
import { company } from '@/data/company'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal'
import { ImageReveal } from '@/components/ui/ImageReveal'
import { TiltCard } from '@/components/ui/TiltCard'
import { asset } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const pillars = [
  {
    icon: Factory,
    title: 'Manufactured in-house',
    body: 'Cranes, hoists, winches, crabs, end carriages and wheel assemblies are designed and built at the Desur works.',
  },
  {
    icon: ShieldCheck,
    title: 'Built to Indian Standards',
    body: 'Duty classification and structural design follow IS 3177, IS 4137, IS 807, IS 3938 and IS 9507 : 1979.',
  },
  {
    icon: Wrench,
    title: 'Engineered to order',
    body: 'Cranes are customized in various specifications as per the requirement of the clients, from 1t crabs to 100 tonne bridges.',
  },
  {
    icon: Users,
    title: 'Proven in the field',
    body: 'Winch machines supplied to Tata Steel and Texmaco Rail & Engineering, with a presence across 26 states.',
  },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLSpanElement>(null)
  const reduce = !!useReducedMotion()

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', reduce ? '-6%' : '10%'])

  /* GSAP: scrub the divider rule as the section travels through the viewport. */
  useEffect(() => {
    if (reduce) return
    const el = railRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: el.parentElement,
            start: 'top 88%',
            end: 'bottom 55%',
            scrub: 0.6,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reduce])

  return (
    <section ref={sectionRef} id="about" className="relative bg-paper-50 pb-0! section-y">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid-fine opacity-60" />

      <div className="container-x">
        {/* ---------- Intro: copy card + visual card ---------- */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:items-stretch lg:gap-10">
          {/* Copy */}
          <Reveal kind="up" className="flex">
            <div className="panel group flex flex-col justify-center p-7 sm:p-9 lg:p-10">
              <SectionHeading
                kicker="About the company"
                title="A Belgaum company that equips Indian industry"
                highlight={['Belgaum']}
                description={
                  <>
                    {company.name} manufactures and supplies material handling equipment under the{' '}
                    <strong className="font-semibold text-ink-900">{company.brandMark}</strong> mark —
                    from electric wire rope and chain hoists to single- and double-girder EOT cranes,
                    goliath gantries, jib cranes, electric winches and the crabs, end carriages and
                    wheel assemblies that go inside them.
                  </>
                }
              />

              <p className="mt-6 leading-relaxed text-ink-600 measure">
                The company is {company.certification} certified and manufactures in India, operating
                a city office in Belgaum and a works unit in the KSSIDC Industrial Area at Desur.
              </p>
            </div>
          </Reveal>

          {/* Visual */}
          <ImageReveal duration={1.1} className="rounded-card">
            <div className="panel group relative h-full overflow-hidden elev-2">
              <div className="h-full min-h-72 overflow-hidden max-lg:aspect-4/3 max-lg:min-h-0">
                <motion.img
                  style={{ y: imgY }}
                  src={asset('hero-factory.webp')}
                  alt="Two overhead EOT cranes installed along a fabrication bay runway"
                  width={2200}
                  height={1888}
                  loading="lazy"
                  decoding="async"
                  className="h-[112%] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-ink-950/85 via-ink-950/15 to-transparent"
              />

       
            </div>
          </ImageReveal>
        </div>

        {/* ---------- Scrubbed divider ---------- */}
        <div aria-hidden="true" className="relative mt-14 h-px w-full bg-ink-950/10 sm:mt-16">
          <span
            ref={railRef}
            className="absolute inset-y-0 left-0 block w-full origin-left bg-linear-to-r from-brand-500 via-brand-600 to-azure-600"
          />
        </div>

        {/* ---------- Pillars as cards ---------- */}
        <StaggerGroup gap={0.08} className="mt-10 grid gap-5 sm:grid-cols-2">
          {pillars.map((p) => (
            <StaggerItem key={p.title} kind="up" distance={26}>
              <TiltCard intensity={3} className="h-full">
                <article className="panel panel-lift group relative flex h-full gap-5 overflow-hidden p-6 sm:p-7">
                  <span aria-hidden="true" className="edge-wipe rounded-t-card" />

                  <span className="relative grid size-12 shrink-0 place-items-center self-start rounded-2xl border border-azure-600/15 bg-azure-50 text-azure-600 transition-all duration-(--duration-ui) group-hover:scale-110 group-hover:rotate-6 group-hover:bg-azure-600 group-hover:text-white">
                    <p.icon className="size-[1.35rem]" aria-hidden="true" />
                  </span>

                  <div className="relative min-w-0">
                    <h3 className="text-[1.0625rem] leading-snug font-semibold">{p.title}</h3>
                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-600">{p.body}</p>
                  </div>
                </article>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

   
    </section>
  )
}
