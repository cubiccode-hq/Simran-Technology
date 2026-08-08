import { useMemo, useState, useDeferredValue } from 'react'
import { AnimatePresence, motion, LayoutGroup } from 'framer-motion'
import { Search, X, PackageSearch, SlidersHorizontal } from 'lucide-react'
import { products, categories, materialHandlingRange } from '@/data/products'
import type { Product, ProductCategory } from '@/data/types'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal'
import { ProductCard } from './ProductCard'
import { ProductDialog } from './ProductDialog'
import { asset, cn } from '@/lib/utils'

type Filter = ProductCategory | 'all'

/** Everything a product can be matched on, flattened once. */
function haystack(p: Product) {
  return [
    p.name,
    p.tagline,
    p.category,
    ...(p.keywords ?? []),
    ...(p.features ?? []),
    ...(p.applications ?? []),
    ...(p.standards ?? []),
    ...(p.description ?? []),
    ...(p.specs ?? []).flatMap((s) => [s.label, s.value]),
  ]
    .join(' ')
    .toLowerCase()
}

const INDEX = new Map(products.map((p) => [p.id, haystack(p)]))

export function Products() {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<Product | null>(null)
  const deferredQuery = useDeferredValue(query)

  const visible = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase()
    return products.filter((p) => {
      const matchesCategory = filter === 'all' || p.category === filter
      if (!matchesCategory) return false
      if (!q) return true
      return (INDEX.get(p.id) ?? '').includes(q)
    })
  }, [filter, deferredQuery])

  const countFor = (id: Filter) =>
    id === 'all' ? products.length : products.filter((p) => p.category === id).length

  const filtered = filter !== 'all' || query.trim().length > 0

  return (
    <section id="products" className="relative bg-paper section-y">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(80%_44%_at_50%_0%,rgba(11,95,165,0.07),transparent_62%)]"
      />

      <div className="container-x">
        <SectionHeading
          kicker="Product catalog"
          title="Eleven product lines, engineered end to end"
          highlight={['engineered']}
          description="Every specification below is reproduced from the Simran Technology cranes and components manual. Filter by family or search by capacity, standard or application."
        />

        {/* ---------- Controls ---------- */}
        <Reveal kind="up" delay={0.12} className="mt-10">
          <div className="panel-muted p-4 sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Category filter */}
              <LayoutGroup id="product-filter">
                <div
                  role="tablist"
                  aria-label="Filter products by category"
                  className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:pb-0"
                >
                  {categories.map((c) => {
                    const isActive = filter === c.id
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setFilter(c.id as Filter)}
                        className={cn(
                          'relative shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold whitespace-nowrap',
                          'transition-colors duration-(--duration-hover)',
                          'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600',
                          isActive
                            ? 'border-azure-600 text-white'
                            : 'border-ink-950/10 bg-white text-ink-600 hover:border-azure-600/40 hover:text-ink-950',
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="filter-pill"
                            className="absolute inset-0 rounded-full bg-azure-600"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-2">
                          {c.label}
                          <span
                            className={cn(
                              'rounded-full px-1.5 py-0.5 text-[0.6875rem] tabular',
                              isActive ? 'bg-white/22 text-white' : 'bg-paper-100 text-ink-500',
                            )}
                          >
                            {countFor(c.id as Filter)}
                          </span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </LayoutGroup>

              {/* Search */}
              <div className="relative w-full shrink-0 lg:w-80">
                <label htmlFor="product-search" className="sr-only">
                  Search products
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-400"
                  aria-hidden="true"
                />
                <input
                  id="product-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Capacity, standard, application…"
                  className="h-12 w-full rounded-full border border-ink-950/10 bg-white pr-11 pl-11 text-[0.9375rem] text-ink-900 elev-1 outline-none transition-[border-color,box-shadow] duration-(--duration-hover) placeholder:text-ink-400 hover:border-ink-950/20 focus:border-azure-600 focus:ring-3 focus:ring-azure-600/15"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full text-ink-400 transition-colors hover:bg-paper-100 hover:text-ink-900"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Result readout — a spec line rather than a bare count */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink-950/8 pt-3.5">
              <span className="tech-label inline-flex items-center gap-2 text-ink-400">
                <SlidersHorizontal className="size-3.5" aria-hidden="true" />
                Showing
              </span>
              <span className="text-[0.8125rem] font-semibold text-ink-800 tabular">
                {visible.length} of {products.length} product{products.length === 1 ? '' : 's'}
              </span>
              {filtered && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setFilter('all')
                  }}
                  className="ml-auto text-[0.8125rem] font-semibold text-azure-600 underline-offset-3 transition-colors hover:text-azure-700 hover:underline"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* ---------- Grid ---------- */}
        <div aria-live="polite" className="sr-only">
          {visible.length} product{visible.length === 1 ? '' : 's'} shown
        </div>

        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.07 }}
                /* Raised on hover so the popped-out render draws over neighbouring cards. */
                className="relative hover:z-20"
              >
                <ProductCard
                  product={p}
                  onOpen={setActive}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {visible.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex flex-col items-center rounded-card border border-dashed border-ink-950/15 bg-paper-50 px-6 py-20 text-center"
          >
            <span className="grid size-14 place-items-center rounded-2xl border border-ink-950/8 bg-white text-ink-300 elev-1">
              <PackageSearch className="size-7" aria-hidden="true" />
            </span>
            <p className="mt-5 text-h4 font-semibold">No products match that search</p>
            <p className="mt-2 max-w-sm text-ink-500">
              Try a capacity like “20T”, a standard like “IS 807”, or an application like “steel plant”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setFilter('all')
              }}
              className="mt-6 rounded-full border border-ink-950/14 bg-white px-5 py-2.5 text-sm font-semibold text-ink-800 transition-colors duration-(--duration-hover) hover:border-azure-600 hover:bg-azure-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
            >
              Reset filters
            </button>
          </motion.div>
        )}

        {/* ---------- Wider material handling range ---------- */}
        <div className="mt-24 sm:mt-32">
          <SectionHeading
            as="h3"
            kicker="Also supplied"
            title="The complete material handling range"
            align="center"
            description="Further equipment listed on the Simran Technology product sheets."
          />

          <StaggerGroup
            gap={0.035}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          >
            {materialHandlingRange.map((item) => (
              <StaggerItem key={item.name} kind="scale">
                <figure className="panel panel-lift group relative h-full overflow-hidden">
                  <span aria-hidden="true" className="edge-wipe rounded-t-card" />
                  <div className="aspect-square overflow-hidden bg-white p-3">
                    <img
                      src={asset(item.image)}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>
                  <figcaption className="border-t border-ink-950/6 bg-paper-50 px-3 py-3 text-center text-[0.75rem] leading-snug font-medium text-ink-600 transition-colors duration-(--duration-ui) group-hover:text-azure-700">
                    {item.name}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>

      <ProductDialog product={active} onClose={() => setActive(null)} />
    </section>
  )
}
