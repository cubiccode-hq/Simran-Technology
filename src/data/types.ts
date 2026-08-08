export type ProductCategory = 'hoists' | 'cranes' | 'winches' | 'components'

export interface SpecRow {
  label: string
  value: string
}

export interface SpecTable {
  title?: string
  columns: string[]
  rows: string[][]
}

export interface DetailBlock {
  title: string
  body: string
}

export interface GalleryItem {
  src: string
  alt: string
  caption?: string
}

export interface Product {
  id: string
  name: string
  category: ProductCategory
  /** Short factual restatement drawn from the manual. */
  tagline: string
  image: string
  imageAlt: string
  /** Product renders sit on a light plate; photos keep their own background. */
  imageStyle?: 'cutout' | 'photo'
  /** Headline metric shown on the card, verbatim from the manual. */
  metric?: { value: string; label: string }
  description?: string[]
  features?: string[]
  optional?: string[]
  applications?: string[]
  standards?: string[]
  specs?: SpecRow[]
  specTables?: SpecTable[]
  details?: DetailBlock[]
  gallery?: GalleryItem[]
  /** Free-text keywords powering the catalog search box. */
  keywords?: string[]
}

export interface RangeItem {
  name: string
  image: string
}
