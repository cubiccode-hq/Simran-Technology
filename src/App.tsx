import { lazy, Suspense } from 'react'
import { useLenis } from '@/hooks/useLenis'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { Cursor } from '@/components/layout/Cursor'
import { FloatingActions } from '@/components/layout/FloatingActions'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'

/* Below-the-fold sections are split out of the initial bundle. */
const Products = lazy(() =>
  import('@/components/sections/Products').then((m) => ({ default: m.Products })),
)
/* Disabled — uncomment together with the matching tags in <main> below.
const WhyChooseUs = lazy(() =>
  import('@/components/sections/WhyChooseUs').then((m) => ({ default: m.WhyChooseUs })),
)
const Industries = lazy(() =>
  import('@/components/sections/Industries').then((m) => ({ default: m.Industries })),
)
*/
const Contact = lazy(() =>
  import('@/components/sections/Contact').then((m) => ({ default: m.Contact })),
)
const Footer = lazy(() => import('@/components/layout/Footer').then((m) => ({ default: m.Footer })))

/** Reserves vertical space so lazy boundaries don't collapse the scroll height. */
function SectionFallback() {
  return <div aria-hidden="true" className="min-h-[60svh]" />
}

export default function App() {
  useLenis()

  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Navbar />

      <main id="main">
        <Hero />
        <About />

        <Suspense fallback={<SectionFallback />}>
          <Products />
          {/* <WhyChooseUs /> */}
          {/* <Industries /> */}
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>

      <FloatingActions />
    </>
  )
}
