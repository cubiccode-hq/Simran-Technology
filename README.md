# Simran Technology — Cranes & Components

Single-page product catalog for Simran Technology, Belgaum.

Every fact, figure, specification, photograph and product name on the site is
transcribed or extracted from two sources supplied by the company:

- `Simran_Technology_Cranes_and_Components_Manual.pdf` — 21-page product manual
- Two product brochure sheets (WhatsApp JPEGs)

No placeholder copy, invented specifications, fabricated history or stock
photography is used anywhere. Where the source material had no information for
a field, that field is simply omitted.

## Stack

| Concern | Choice |
| --- | --- |
| Build | Vite 8 + React 19 + TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` design tokens) |
| Animation | Framer Motion (component/scroll motion), GSAP ScrollTrigger (scrubbed rail) |
| Smooth scroll | Lenis |
| Carousel | Swiper |
| Forms | React Hook Form + Zod |
| Dialog | Radix UI |
| Icons | Lucide |

## Commands

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + production build to dist/
npm run preview   # serve the production build
```

## Design

The palette and layout follow the printed manual rather than a generic
industrial template:

- **Deep blue `#0B5FA5`** — the manual's product-page header bands. Used for the
  section band in the product dialog, the statistics band, category chips and
  the footer name bar.
- **Amber `#F5A02D`** — the manual's orange block labels (`FEATURES`,
  `OPTIONAL`, `SPECIFICATION`). Used for kickers, primary CTAs and accents.
  Small uppercase labels use `brand-800` so they clear 4.5:1 on white.
- **White / `#F8FAFC` paper** — page surfaces, with product renders sitting on a
  light "plate" gradient.

## Content structure

`src/data/` is the single source of truth and is fully typed:

- `company.ts` — identity, addresses, contact, statistics, standards, industries
- `products.ts` — 11 detailed product lines plus the 18-item brochure range
- `types.ts` — `Product`, `SpecTable`, `GalleryItem`, …

To correct or extend the catalog, edit these files only; the UI derives
everything (filters, counts, search index, footer lists, contact dropdown) from
them.

## Assets

`public/assets/` (66 files, ~2.1 MB) was generated from the source documents:

- Product renders were extracted from the PDF (JPEG 2000), background-keyed to
  transparency, and re-encoded as WebP.
- The jib crane render is composited from two crops of its manual page, because
  the page's single embedded image also contained body text.
- Installation photographs keep their printed captions as figure captions.
- The `Load Lift` logo and `Make in India` mark are cropped from the brochure.
- The 18 brochure tiles are cropped to the photograph only, with the printed
  captions and card drop-shadows trimmed off.

## Notes on the data

- The manual pairs the figure **+150** with a people pictogram and no wording;
  it is rendered as "+150 People".
- `Hydraulic Stakcers`, `Chain Pully Block` and `Wire Rope Double Gurder Crab`
  are reproduced with the brochure's own spelling.
- The contact form has no backend. Submitting composes a pre-filled email to the
  company's published address and hands it to the user's mail client — nothing
  is transmitted from the page.

## Accessibility & performance

- Semantic landmarks, one `h1`, skip link, `aria-current` navigation,
  `aria-live` result count, labelled inputs with inline error messaging.
- All motion is gated behind `prefers-reduced-motion`; Lenis and the custom
  cursor are disabled for reduced-motion users and coarse pointers.
- Below-the-fold sections are code-split; images are lazy-loaded and sized; the
  hero image is preloaded as the LCP element.
- Verified free of horizontal scroll from 320 px to 1920 px.

## Implementation note

`ImageReveal` uses a retracting panel rather than an animated `clip-path`.
Browsers normalise `inset(0% 0% 100% 0%)` down to three components, which leaves
the animation library nothing to interpolate against the four-component target,
and the element stays stuck in its hidden state.
