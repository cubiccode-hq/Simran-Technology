import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { company, locations, navLinks, standards } from '@/data/company'
import { products } from '@/data/products'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal'
import { asset, scrollToId } from '@/lib/utils'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-ink-950/8 bg-paper-50">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40 mask-fade-b" />

      <div className="container-x relative py-16 sm:py-20">
        {/* ================= Row 1: brand · quick links · products ================= */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* ---------- Brand card ---------- */}
          <Reveal kind="up" className="lg:col-span-5">
            <div className="panel group flex h-full flex-col p-7 sm:p-8">
              <div className="flex items-center gap-3.5">
                <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-ink-950/8 bg-white p-1.5 elev-1 transition-transform duration-(--duration-ui) group-hover:scale-105">
                  <img
                    src={asset('loadlift-logo.webp')}
                    alt={`${company.brandMark} — ${company.name}`}
                    width={904}
                    height={648}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-display text-lg font-bold tracking-tight text-ink-950">
                    SIMRAN <span className="text-azure-600">TECHNOLOGY</span>
                  </span>
                  <span className="tech-label mt-1.5 text-brand-800">{company.descriptor}</span>
                </span>
              </div>

              <p className="mt-6 leading-relaxed text-ink-600">
                Manufacturer and supplier of electric hoists, EOT and gantry cranes, jib cranes,
                winches and crane components under the {company.brandMark} mark.
              </p>

              {/* Standards, folded in rather than stranded on their own strip */}
              <div className="mt-auto pt-6">
                <span className="tech-label text-brand-800">Manufactured to</span>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {standards.map((s) => (
                    <li key={s.code}>
                      <span
                        title={s.context}
                        className="inline-flex cursor-default items-center rounded-lg border border-azure-600/20 bg-azure-50 px-2.5 py-1.5 font-display text-[0.75rem] font-bold text-azure-700 tabular transition-colors duration-(--duration-hover) hover:border-azure-600/50 hover:bg-azure-600 hover:text-white"
                      >
                        {s.code}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* ---------- Quick links card ---------- */}
          <Reveal kind="up" delay={0.06} className="lg:col-span-2">
            <nav
              aria-label="Footer quick links"
              className="panel group relative flex h-full flex-col overflow-hidden p-7 sm:p-8"
            >
              <span aria-hidden="true" className="edge-wipe rounded-t-card" />
              <h3 className="kicker">Quick links</h3>
              <StaggerGroup gap={0.05} as="ul" className="mt-5 flex flex-col gap-3">
                {navLinks.map((l) => (
                  <StaggerItem key={l.id} kind="up" as="li">
                    <a
                      href={`#${l.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToId(l.id)
                      }}
                      className="group/link -my-0.5 inline-flex items-center gap-1.5 py-0.5 text-[0.9375rem] text-ink-600 transition-colors duration-(--duration-hover) hover:text-azure-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
                    >
                      {l.label}
                      <ArrowUpRight
                        className="size-3.5 opacity-0 transition-all duration-(--duration-hover) group-hover/link:translate-x-0.5 group-hover/link:opacity-100"
                        aria-hidden="true"
                      />
                    </a>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              {/* Credentials sit here so the short column carries its own weight */}
              <div className="mt-auto flex flex-col gap-2.5 pt-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-ink-950/10 bg-paper-50 px-3 py-2 text-[0.6875rem] font-semibold whitespace-nowrap text-ink-700">
                  <BadgeCheck className="size-3.5 shrink-0 text-azure-600" aria-hidden="true" />
                  {company.certification}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-ink-950/10 bg-paper-50 px-3 py-2 text-[0.6875rem] font-semibold whitespace-nowrap text-ink-700">
                  <img
                    src={asset('make-in-india.webp')}
                    alt=""
                    width={629}
                    height={282}
                    loading="lazy"
                    className="h-3.5 w-auto shrink-0"
                  />
                  {company.origin}
                </span>
              </div>
            </nav>
          </Reveal>

          {/* ---------- Products card ---------- */}
          <Reveal kind="up" delay={0.12} className="lg:col-span-5">
            <nav
              aria-label="Footer product links"
              className="panel group relative h-full overflow-hidden p-7 sm:p-8"
            >
              <span aria-hidden="true" className="edge-wipe rounded-t-card" />
              <h3 className="kicker">Products</h3>
              <StaggerGroup
                gap={0.035}
                as="ul"
                className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2"
              >
                {products.map((p) => (
                  <StaggerItem key={p.id} kind="up" as="li">
                    <a
                      href="#products"
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToId('products')
                      }}
                      className="-my-0.5 flex items-baseline gap-2.5 py-0.5 text-[0.9375rem] text-ink-600 transition-colors duration-(--duration-hover) hover:text-azure-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
                    >
                      {p.name}
                    </a>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </nav>
          </Reveal>
        </div>

        {/* ================= Bottom bar ================= */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-ink-950/8 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[0.8125rem] text-ink-500">
            © {year} {company.name}. All rights reserved, Designed and Developed by{' '}
            <a
              href="https://cubiccode.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink-600 underline decoration-ink-950/20 underline-offset-2 transition-colors duration-(--duration-hover) hover:text-azure-700 hover:decoration-azure-700/40 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
            >
              Cubiccode
            </a>
          </p>
          <p className="text-[0.8125rem] text-ink-500">{locations[1].oneLine}</p>
        </div>
      </div>

      {/* ---------- Blue name band, as printed at the foot of every manual page ---------- */}
      <div className="catalog-band py-4">
        <p className="container-x text-center font-display text-sm font-bold tracking-[0.3em] text-white uppercase sm:text-base">
          {company.name}
        </p>
      </div>
    </footer>
  )
}
