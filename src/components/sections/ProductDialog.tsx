import { useEffect, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, A11y, Keyboard } from 'swiper/modules'
import { X, Check, Settings2, MapPin, ArrowRight, Phone } from 'lucide-react'
import type { Product } from '@/data/types'
import { company } from '@/data/company'
import { Button } from '@/components/ui/Button'
import { asset, cn, scrollToId, telHref } from '@/lib/utils'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface ProductDialogProps {
  product: Product | null
  onClose: () => void
}

const EASE = [0.16, 1, 0.3, 1] as const

/* Hover pop-out for the sheet's render, mirroring the catalog card.
   Driven by variants rather than `group-hover:` utilities so the motion is
   owned in one place and survives the portal. */
const POP_EASE = [0.22, 1, 0.36, 1] as const

const dialogImageVariants: Variants = {
  rest: { scale: 1, y: 0, transition: { duration: 0.55, ease: POP_EASE } },
  hover: { scale: 1.09, y: -14, transition: { duration: 0.6, ease: POP_EASE } },
}

const dialogShadowVariants: Variants = {
  rest: { opacity: 0.24, scaleX: 0.85, scaleY: 1, transition: { duration: 0.55, ease: POP_EASE } },
  hover: { opacity: 0.5, scaleX: 1.2, scaleY: 0.7, transition: { duration: 0.6, ease: POP_EASE } },
}

const dialogOrbVariants: Variants = {
  rest: { opacity: 0, scale: 0.7, transition: { duration: 0.5, ease: POP_EASE } },
  hover: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: POP_EASE } },
}

const dialogRingVariants: Variants = {
  rest: { opacity: 0, scale: 0.75, transition: { duration: 0.5, ease: POP_EASE } },
  hover: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: POP_EASE } },
}

const CATEGORY_LABEL: Record<Product['category'], string> = {
  hoists: 'Hoist',
  cranes: 'Crane',
  winches: 'Winch',
  components: 'Component',
}

function Chips({ items, icon: Icon }: { items: string[]; icon: typeof Check }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 rounded-lg bg-paper-50 px-3 py-2.5 text-[0.9375rem] leading-relaxed text-ink-700"
        >
          <Icon className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Orange uppercase label over a hairline — the manual's block heading. */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-ink-950/8 pt-7">
      <h4 className="kicker mb-4 flex items-center gap-2.5">
        <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-brand-500" />
        {title}
      </h4>
      {children}
    </section>
  )
}

export function ProductDialog({ product, onClose }: ProductDialogProps) {
  const reduce = !!useReducedMotion()
  const open = Boolean(product)
  const scrollRef = useRef<HTMLDivElement>(null)
  const paneRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  /**
   * Lenis drives the page scroll on its own RAF loop, so Radix's scroll lock
   * alone still leaves the page creeping behind the dialog. Park Lenis while
   * the dialog is open and hand scrolling back when it closes.
   */
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
    return () => lenis.start()
  }, [open])

  /* Each product opens at the top of its own sheet. */
  useEffect(() => {
    if (!product) return
    setProgress(0)
    scrollRef.current?.scrollTo({ top: 0 })
    paneRef.current?.scrollTo({ top: 0 })
  }, [product])

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const max = el.scrollHeight - el.clientHeight
    setProgress(max > 8 ? el.scrollTop / max : 0)
  }

  /** Only cut-out renders lift off the plate — a full-bleed photo has no silhouette. */
  const popOut = !!product && product.imageStyle !== 'photo' && !reduce

  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <AnimatePresence>
        {open && product && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-110 bg-ink-950/55 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild>
              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
                transition={{ duration: 0.4, ease: EASE }}
                className={cn(
                  'fixed z-120 flex flex-col overflow-hidden bg-white elev-2',
                  'inset-x-0 bottom-0 max-h-[92svh] rounded-t-3xl',
                  'sm:inset-x-4 sm:bottom-4 sm:rounded-3xl md:inset-x-8',
                  'lg:inset-x-auto lg:top-1/2 lg:bottom-auto lg:left-1/2 lg:h-[88svh] lg:max-h-none',
                  'lg:w-[min(76rem,94vw)] lg:-translate-x-1/2 lg:-translate-y-1/2',
                )}
              >
                {/* ---------- Header: blue band across the full sheet ---------- */}
                <header className="catalog-band relative shrink-0 px-5 py-4 sm:px-8 sm:py-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="tech-label rounded-full bg-white/18 px-2.5 py-1 text-white">
                          {CATEGORY_LABEL[product.category]}
                        </span>
                      </div>
                      <Dialog.Title className="mt-2 font-display text-h3 leading-none font-bold text-white uppercase">
                        {product.name}
                      </Dialog.Title>
                    </div>

                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close product details"
                        className="grid size-11 shrink-0 place-items-center rounded-full bg-white/12 text-white transition-colors duration-(--duration-hover) hover:bg-white hover:text-azure-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                      >
                        <X className="size-5" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  {/* Headline figures + standards, read straight off the spec sheet */}
                  {(product.metric || product.standards?.length) && (
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {product.metric && (
                        <span className="inline-flex items-baseline gap-2 rounded-lg bg-brand-500 px-3 py-1.5 text-ink-950">
                          <span className="font-display text-sm font-bold tabular">
                            {product.metric.value}
                          </span>
                          <span className="tech-label opacity-70">{product.metric.label}</span>
                        </span>
                      )}
                      {product.standards?.map((s) => (
                        <span
                          key={s}
                          className="tech-label rounded-lg border border-white/25 px-2.5 py-1.5 text-white/90"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Scroll progress for the sheet */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand-400"
                    style={{ transform: `scaleX(${progress})` }}
                  />
                </header>

                {/* ---------- Body: the only scroll container ---------- */}
                {/*
                  Below lg the whole body scrolls as one column. From lg the
                  visual pane is fixed and only the specification column
                  scrolls, so the render stays in view however long the
                  spec sheet runs.
                */}
                <div
                  ref={scrollRef}
                  onScroll={onScroll}
                  /* Lenis claims wheel events globally — even while stopped — so it
                     has to be told to leave this subtree to native scrolling. */
                  data-lenis-prevent
                  className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain lg:flex-row lg:overflow-hidden"
                >
                  {/* Visual — held in place while the specs scroll past */}
                  <motion.div
                    initial="rest"
                    animate="rest"
                    whileHover={popOut ? 'hover' : undefined}
                    className={cn(
                      'relative flex items-center justify-center overflow-hidden p-5 sm:p-6 lg:p-7',
                      'min-h-72 shrink-0 sm:min-h-96 lg:min-h-0 lg:w-[50%]',
                      product.imageStyle === 'photo' ? 'bg-paper-200' : 'plate',
                    )}
                  >
                    {popOut && (
                      <>
                        {/* Bloom that opens up behind the lifted render */}
                        <motion.span
                          aria-hidden="true"
                          variants={dialogOrbVariants}
                          className="pointer-events-none absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure-600/20 blur-3xl"
                        />
                        <motion.span
                          aria-hidden="true"
                          variants={dialogRingVariants}
                          className="pointer-events-none absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-azure-600/30"
                        />
                        {/* Contact shadow the render lifts away from */}
                        <motion.span
                          aria-hidden="true"
                          variants={dialogShadowVariants}
                          className="pointer-events-none absolute bottom-10 left-1/2 h-6 w-3/5 -translate-x-1/2 rounded-[50%] bg-ink-950/40 blur-xl"
                        />
                      </>
                    )}

                    <motion.img
                      variants={popOut ? dialogImageVariants : undefined}
                      src={asset(product.image)}
                      alt={product.imageAlt}
                      className={cn(
                        'relative max-h-full w-full will-change-transform',
                        product.imageStyle === 'photo'
                          ? 'h-full object-cover'
                          : 'object-contain drop-shadow-[0_24px_40px_rgba(13,32,64,0.18)]',
                      )}
                    />
                  </motion.div>

                  {/* Specification column */}
                  <div
                    ref={paneRef}
                    onScroll={onScroll}
                    data-lenis-prevent
                    className="min-h-0 border-t border-ink-950/8 p-6 sm:p-9 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain lg:border-t-0 lg:border-l lg:p-10"
                  >
                    <Dialog.Description className="text-lead leading-relaxed text-ink-600">
                      {product.tagline}
                    </Dialog.Description>

                    <div className="mt-8 flex flex-col gap-7">
                      {product.description?.length ? (
                        <div className="flex flex-col gap-4">
                          {product.description.map((para, i) => (
                            <p key={i} className="leading-[1.7] text-ink-700">
                              {para}
                            </p>
                          ))}
                        </div>
                      ) : null}

                      {product.features?.length ? (
                        <Block title="Features">
                          <Chips items={product.features} icon={Check} />
                        </Block>
                      ) : null}

                      {product.optional?.length ? (
                        <Block title="Optional">
                          <Chips items={product.optional} icon={Settings2} />
                        </Block>
                      ) : null}

                      {product.applications?.length ? (
                        <Block title="Applications">
                          <Chips items={product.applications} icon={MapPin} />
                        </Block>
                      ) : null}

                      {product.specs?.length ? (
                        <Block title="Specification">
                          <dl className="overflow-hidden rounded-xl border border-ink-950/10">
                            {product.specs.map((row, i) => (
                              <div
                                key={row.label}
                                className={cn(
                                  'grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-4',
                                  i % 2 === 0 ? 'bg-paper-50' : 'bg-white',
                                )}
                              >
                                <dt className="tech-label text-ink-500">{row.label}</dt>
                                <dd className="text-[0.9375rem] text-ink-900 tabular">
                                  {row.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </Block>
                      ) : null}

                      {product.specTables?.map((table) => (
                        <Block key={table.title ?? 'table'} title={table.title ?? 'Specification'}>
                          <div className="overflow-x-auto overscroll-x-contain rounded-xl border border-ink-950/10">
                            <table className="w-full min-w-136 border-collapse text-left text-sm">
                              <thead>
                                <tr className="bg-azure-600">
                                  {table.columns.map((c, ci) => (
                                    <th
                                      key={c}
                                      scope="col"
                                      className={cn(
                                        'px-3 py-3 font-display text-[0.75rem] font-bold tracking-wider text-white uppercase',
                                        // Keep the row key readable while the table scrolls
                                        ci === 0 && 'sticky left-0 z-10 bg-azure-600',
                                      )}
                                    >
                                      {c}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {table.rows.map((row, ri) => (
                                  <tr key={ri} className={ri % 2 === 0 ? 'bg-paper-50' : 'bg-white'}>
                                    {row.map((cell, ci) => (
                                      <td
                                        key={ci}
                                        className={cn(
                                          'border-b border-ink-950/8 px-3 py-3',
                                          ci === 0
                                            ? cn(
                                                'sticky left-0 z-10 font-semibold text-ink-900',
                                                ri % 2 === 0 ? 'bg-paper-50' : 'bg-white',
                                              )
                                            : 'text-ink-700 tabular',
                                        )}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </Block>
                      ))}

                      {product.details?.length ? (
                        <Block title="Construction">
                          <div className="grid gap-4 sm:grid-cols-2">
                            {product.details.map((d) => (
                              <div
                                key={d.title}
                                className="rounded-xl border border-ink-950/8 bg-paper-50 p-5"
                              >
                                <h5 className="font-display text-[0.9375rem] font-bold text-brand-800 uppercase">
                                  {d.title}
                                </h5>
                                <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-700">
                                  {d.body}
                                </p>
                              </div>
                            ))}
                          </div>
                        </Block>
                      ) : null}

                      {product.gallery?.length ? (
                        <Block title="From the works">
                          <Swiper
                            modules={[Navigation, Pagination, A11y, Keyboard]}
                            navigation
                            keyboard={{ enabled: true }}
                            pagination={{ clickable: true }}
                            spaceBetween={16}
                            slidesPerView={1}
                            breakpoints={{ 640: { slidesPerView: 2 } }}
                            className="product-swiper pb-11!"
                          >
                            {product.gallery.map((g) => (
                              <SwiperSlide key={g.src} className="h-auto!">
                                <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-ink-950/10 bg-white">
                                  <img
                                    src={asset(g.src)}
                                    alt={g.alt}
                                    loading="lazy"
                                    decoding="async"
                                    className="aspect-4/3 w-full object-contain"
                                  />
                                  {g.caption && (
                                    <figcaption className="flex-1 border-t border-ink-950/8 bg-paper-50 px-4 py-3 text-[0.8125rem] leading-relaxed text-ink-600">
                                      {g.caption}
                                    </figcaption>
                                  )}
                                </figure>
                              </SwiperSlide>
                            ))}
                          </Swiper>
                        </Block>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* ---------- Sticky action bar ---------- */}
                <footer className="flex shrink-0 flex-wrap items-center gap-3 border-t border-ink-950/10 bg-paper-50 px-5 py-4 sm:px-8">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => {
                      onClose()
                      window.setTimeout(() => scrollToId('contact'), 220)
                    }}
                    icon={<ArrowRight className="size-4" />}
                  >
                    Enquire about this product
                  </Button>

                  <a
                    href={telHref(company.phoneRaw)}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-950/14 bg-white px-5 text-[0.9375rem] font-semibold text-ink-800 transition-colors duration-(--duration-hover) hover:border-azure-600 hover:text-azure-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
                  >
                    <Phone className="size-4 text-azure-600" aria-hidden="true" />
                    <span className="tabular">{company.phone}</span>
                  </a>

                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="ml-auto hidden -my-1 py-1 text-[0.8125rem] font-semibold text-ink-500 underline-offset-3 transition-colors hover:text-ink-900 hover:underline sm:inline"
                    >
                      Back to catalog
                    </button>
                  </Dialog.Close>
                </footer>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
