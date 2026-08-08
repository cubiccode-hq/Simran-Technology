import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '@/data/types'
import { TiltCard } from '@/components/ui/TiltCard'
import { asset, cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  onOpen: (p: Product) => void
}

const CATEGORY_LABEL: Record<Product['category'], string> = {
  hoists: 'Hoist',
  cranes: 'Crane',
  winches: 'Winch',
  components: 'Component',
}

const EASE = [0.22, 1, 0.36, 1] as const

const cardVariants: Variants = {
  rest: { y: 0 },
  hover: { y: -8 },
}

/** Lifts the cut-out render off the plate and toward the viewer. */
const imageVariants: Variants = {
  rest: { z: 0, scale: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  hover: { z: 140, scale: 1.26, y: -20, transition: { duration: 0.6, ease: EASE } },
}

/** Contact shadow spreads and softens as the render rises off the plate. */
const shadowVariants: Variants = {
  rest: { opacity: 0.28, scaleX: 0.8, scaleY: 1, transition: { duration: 0.55, ease: EASE } },
  hover: { opacity: 0.55, scaleX: 1.2, scaleY: 0.7, transition: { duration: 0.6, ease: EASE } },
}

const orbVariants: Variants = {
  rest: { opacity: 0, scale: 0.65, transition: { duration: 0.5, ease: EASE } },
  hover: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE } },
}

const ringVariants: Variants = {
  rest: { opacity: 0, scale: 0.72, transition: { duration: 0.5, ease: EASE } },
  hover: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: EASE } },
}

export function ProductCard({ product, onOpen }: ProductCardProps) {
  const reduce = !!useReducedMotion()
  const isPhoto = product.imageStyle === 'photo'
  /** Only cut-out renders pop out — a full-bleed photo has no silhouette to lift. */
  const popOut = !isPhoto && !reduce

  /* Two headline figures, read straight off the spec sheet. */
  const keySpecs = (product.specs ?? []).slice(0, 2)

  return (
    <TiltCard intensity={5} className="h-full">
      <motion.article
        layout
        variants={cardVariants}
        initial="rest"
        animate="rest"
        whileHover={reduce ? undefined : 'hover'}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        style={{ transformStyle: 'preserve-3d' }}
        data-cursor="hot"
        className={cn(
          'panel group relative flex h-full cursor-pointer flex-col transition-[border-color,box-shadow] duration-(--duration-ui) hover:border-azure-600/30 hover:elev-2',
          // Without a render to lift out, the card can keep clipping its own corners.
          !popOut && 'overflow-hidden',
        )}
      >
        {/* Amber hairline wipes across the top edge on hover */}
        <span aria-hidden="true" className="edge-wipe z-30 rounded-t-card" />

        {/* ---------- Image plate (stays clipped) ---------- */}
        <div
          className={cn(
            'relative aspect-16/11 overflow-hidden rounded-t-card',
            isPhoto ? 'bg-paper-200' : 'plate',
          )}
        >
          {!isPhoto && (
            <>
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_118%,rgba(11,95,165,0.14),transparent_70%)]"
              />

              {/* Bloom that opens up behind the lifted render */}
              <motion.span
                aria-hidden="true"
                variants={orbVariants}
                className="pointer-events-none absolute top-1/2 left-1/2 size-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure-600/22 blur-3xl"
              />
              <motion.span
                aria-hidden="true"
                variants={ringVariants}
                className="pointer-events-none absolute top-1/2 left-1/2 size-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-azure-600/30"
              />

              {/* Contact shadow the render lifts away from */}
              <motion.span
                aria-hidden="true"
                variants={shadowVariants}
                className="pointer-events-none absolute bottom-5 left-1/2 h-6 w-3/5 -translate-x-1/2 rounded-[50%] bg-ink-950/45 blur-xl"
              />
            </>
          )}

          {/* Photos render in place — cut-outs are drawn outside the clip, below. */}
          {isPhoto && (
            <img
              src={asset(product.image)}
              alt={product.imageAlt}
              loading="lazy"
              decoding="async"
              className="relative h-full w-full object-cover transition-transform duration-[900ms] ease-out will-change-transform group-hover:scale-[1.07]"
            />
          )}

          {/* Category chip — blue band styling from the manual */}
          <span className="tech-label absolute top-4 left-4 z-10 rounded-full bg-azure-600 px-3 py-1.5 text-white">
            {CATEGORY_LABEL[product.category]}
          </span>

          {/* Metric callout */}
          {product.metric && (
            <span className="absolute right-4 bottom-4 z-10 rounded-xl border border-ink-950/8 bg-white/95 px-3.5 py-2 elev-1 backdrop-blur-sm">
              <span className="block font-display text-sm font-bold text-azure-700 tabular">
                {product.metric.value}
              </span>
              <span className="tech-label block text-brand-800">{product.metric.label}</span>
            </span>
          )}
        </div>

        {/* ---------- Body ---------- */}
        <div className="flex flex-1 flex-col border-t border-ink-950/6 p-6 sm:p-7">
          <h3 className="text-h4 leading-tight font-semibold transition-colors duration-(--duration-ui) group-hover:text-azure-700">
            {product.name}
          </h3>
          <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-600">{product.tagline}</p>

          {/* Headline figures, set like a spec sheet */}
          {keySpecs.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-ink-950/8">
              {keySpecs.map((s) => (
                <div key={s.label} className="min-w-0 bg-paper-50 px-3.5 py-3">
                  <dt className="tech-label text-ink-400">{s.label}</dt>
                  <dd className="mt-1 text-[0.875rem] leading-snug font-semibold wrap-break-word text-ink-900 tabular">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/*
            The button stays the single focusable control, but its ::after is
            stretched over the whole card (the card is the nearest positioned
            ancestor), so a click anywhere on the card opens the sheet.
          */}
          <button
            type="button"
            onClick={() => onOpen(product)}
            className={cn(
              'mt-6 inline-flex items-center gap-2 self-start rounded-full border border-ink-950/12 px-5 py-2.5 text-sm font-semibold text-ink-800',
              'transition-[color,background-color,border-color] duration-(--duration-hover)',
              'group-hover:border-azure-600 group-hover:bg-azure-600 group-hover:text-white',
              'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600',
              "after:absolute after:inset-0 after:z-20 after:rounded-card after:content-['']",
            )}
          >
            View specifications
            <ArrowUpRight
              className="size-4 transition-transform duration-(--duration-hover) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span className="sr-only">for {product.name}</span>
          </button>
        </div>

        {/* ---------- Cut-out render, drawn outside the clipped plate so it can
             break the card edge and travel toward the viewer on hover ---------- */}
        {!isPhoto && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 flex aspect-16/11 items-center justify-center p-6 sm:p-8"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.img
              src={asset(product.image)}
              alt={product.imageAlt}
              loading="lazy"
              decoding="async"
              variants={popOut ? imageVariants : undefined}
              className="h-full w-full object-contain will-change-transform"
              style={{
                filter:
                  'drop-shadow(0 18px 26px rgba(13,32,64,0.22)) drop-shadow(0 6px 12px rgba(11,95,165,0.18))',
              }}
            />
          </div>
        )}
      </motion.article>
    </TiltCard>
  )
}
