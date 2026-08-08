import { BadgeCheck, Gauge, Ruler, ShieldCheck, Cog, Radio, Flag, Boxes } from 'lucide-react'
import { company, stats, peopleStat, clientReferences } from '@/data/company'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal'
import { Counter } from '@/components/ui/Counter'
import { TiltCard } from '@/components/ui/TiltCard'
import { asset } from '@/lib/utils'

/** Each claim traces to a specific line in the manual or brochure. */
const reasons = [
  {
    icon: BadgeCheck,
    title: 'ISO 9001:2015 certified',
    body: 'Quality management certification carried on the company brochure, with load chain certified to ISO 9001—2015.',
  },
  {
    icon: Ruler,
    title: 'Designed to Indian Standards',
    body: 'IS 3177 and IS 4137 for duty classification, IS 807 for structures, IS 3938 for wire rope hoists and IS 9507 : 1979 for winches.',
  },
  {
    icon: Gauge,
    title: 'Tested at 25% overload',
    body: 'Every winch machine is tested at 25% overload before dispatch, with an adequate factor of safety designed into the cranes.',
  },
  {
    icon: ShieldCheck,
    title: 'Unconditional warranty',
    body: 'Offered on electric wire rope hoists and electric chain hoists, alongside upper and lower travel safety limits.',
  },
  {
    icon: Cog,
    title: 'Reputed-make components',
    body: 'HT gearboxes from Elecon (PBL) and DC EM disc brakes from Intorq, made in Germany, with panels to client requirement.',
  },
  {
    icon: Radio,
    title: 'Control options on request',
    body: 'Variable speed control, radio remote control, flame proof builds, disc brakes and best-in-class electrical panels.',
  },
  {
    icon: Boxes,
    title: 'From 0.5 tonne to 100 tonnes',
    body: 'Chain hoists from 0.5T, wire rope hoists to 20T, crabs to 50t, winches to 80 tons and double girder cranes to 100000 kgs.',
  },
  {
    icon: Flag,
    title: 'Make in India',
    body: `Designed and manufactured at the ${company.name} works in the KSSIDC Industrial Area, Desur, Belgaum.`,
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative bg-paper-50 section-y">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid-fine opacity-50" />

      <div className="container-x">
        <SectionHeading
          kicker="Why choose us"
          title="Reasons this equipment stays in service"
          highlight={['service']}
          align="center"
          description="Certification, standards compliance and component choices — each one stated in the company's own documentation."
        />

        {/* ---------- Counters — blue band, as in the manual ---------- */}
        <Reveal kind="up" delay={0.1} className="mt-14">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-card bg-azure-700/25 elev-2 lg:grid-cols-5">
            {[...stats, peopleStat].map((s) => (
              <div
                key={s.label}
                className="group catalog-band px-4 py-7 text-center transition-colors duration-500 hover:bg-azure-700 sm:px-6 sm:py-9"
              >
                <p className="font-display text-3xl font-bold text-white tabular transition-colors duration-500 group-hover:text-brand-300 sm:text-[2.75rem]">
                  <Counter value={s.value} prefix={s.prefix} />
                </p>
                <p className="mt-2 text-[0.8125rem] leading-snug text-white/75">
                  {'context' in s && s.context ? `${s.context} ` : ''}
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ---------- Reason cards ---------- */}
        <StaggerGroup gap={0.06} className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {reasons.map((r) => (
            <StaggerItem key={r.title} kind="up" distance={26}>
              <TiltCard intensity={4} className="h-full">
                <article className="panel panel-lift group relative h-full overflow-hidden p-7">
                  <span aria-hidden="true" className="edge-wipe rounded-t-card" />

                  <div className="relative flex items-start gap-3">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-azure-600/15 bg-azure-50 text-azure-600 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-azure-600 group-hover:text-white">
                      <r.icon className="size-[1.35rem]" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="relative mt-6 text-[1.0625rem] leading-snug font-semibold">
                    {r.title}
                  </h3>
                  <p className="relative mt-3 text-[0.9375rem] leading-relaxed text-ink-600">
                    {r.body}
                  </p>
                </article>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* ---------- Client references ---------- */}
        <Reveal kind="up" delay={0.1} className="mt-6">
          <div className="panel overflow-hidden">
            <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div>
                <span className="kicker">Supplied to</span>
                <p className="mt-4 text-h4 leading-snug font-semibold text-ink-900">
                  Winch machines delivered against class IV duty specifications for
                </p>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {clientReferences.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-ink-950/10 bg-paper-50 px-4 py-2 text-sm font-medium text-ink-800 transition-colors duration-(--duration-hover) hover:border-azure-600/50 hover:bg-azure-50 hover:text-azure-700"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-ink-500 measure">
                  Capacities from a 5 ton, 100 metre lift machine through to a 25 MT double drum winch
                  pulling 80 metres on 20 mm wire rope.
                </p>
              </div>

              <div className="relative shrink-0 lg:w-72">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(245,160,45,0.22),transparent_68%)] blur-xl"
                />
                <img
                  src={asset('winch-electric.webp')}
                  alt="Electric winch machine with gearbox, motor and rope drum on a base frame"
                  width={1481}
                  height={864}
                  loading="lazy"
                  decoding="async"
                  className="relative w-full animate-float drop-shadow-[0_20px_32px_rgba(13,32,64,0.2)]"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
