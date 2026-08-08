/**
 * Every value here is transcribed from the Simran Technology
 * "Cranes & Components" manual (21pp) and the two product brochure sheets.
 * Nothing is inferred or invented.
 */

export const company = {
  name: 'Simran Technology',
  descriptor: 'Cranes & Components',
  brandMark: 'Load Lift',
  certification: 'ISO 9001:2015',
  origin: 'Make in India',
  contactPerson: 'Vikrant Kudale',
  phone: '+91 98454 07235',
  phoneRaw: '+919845407235',
  email: 'simrankudale@gmail.com',
  website: 'www.simrantechnology.com',
  websiteUrl: 'https://www.simrantechnology.com',
} as const

export const locations = [
  {
    kind: 'Office',
    lines: ['2009/1A, 1st Floor', 'Bilgi Jewellers, Ganapat Galli', 'Belgaum'],
    oneLine: '2009/1A, 1st Floor Bilgi Jewellers, Ganapat Galli, Belgaum',
  },
  {
    kind: 'Works',
    lines: ['Plot No. B-13, IT Park', 'KSSIDC Industrial Area, Desur', 'Belgaum – 590016'],
    oneLine: 'Plot No. B-13, IT Park, KSSIDC Industrial Area, Desur, Belgaum – 590016',
  },
] as const

/** Figures reproduced from the manual's closing overview page. */
export const stats = [
  { value: 26, prefix: '+', label: 'States', context: 'Presence in' },
  { value: 700, prefix: '+', label: 'Cranes', context: 'Sold' },
  { value: 9000, prefix: '+', label: 'Electric Wire Rope Hoists', context: 'Sold' },
  { value: 11000, prefix: '+', label: 'Electric Chain Hoists', context: 'Sold' },
] as const

/** The manual pairs "+150" with a people pictogram. */
export const peopleStat = { value: 150, prefix: '+', label: 'People' } as const

/** The five families the manual's overview diagram fans out to. */
export const productFamilies = [
  'Electric Wire Rope Hoists',
  'Overhead Cranes',
  'Jib Crane',
  'Electric Chain Hoists',
  'Electric Winch',
] as const

/** Indian Standards cited across the manual. */
export const standards = [
  { code: 'IS 3177', context: 'Duty classification for EOT cranes' },
  { code: 'IS 4137', context: 'Duty classification for EOT cranes' },
  { code: 'IS 807', context: 'Design of crane structures' },
  { code: 'IS 3938', context: 'Electric wire rope hoists' },
  { code: 'IS 9507 : 1979', context: 'Electric winch machines' },
] as const

/**
 * Applications named across the manual's product pages, grouped into the
 * sectors they belong to. Every entry appears verbatim in the source.
 */
export const industries = [
  {
    title: 'Steel & Heavy Fabrication',
    items: ['Steel plant', 'Heavy Fabrication work', 'Fabrication units', 'Stock yard'],
  },
  {
    title: 'Manufacturing & Process',
    items: ['Manufacturing plant', 'Chemical plant', 'Factories', 'Tool rooms'],
  },
  {
    title: 'Construction & Infrastructure',
    items: ['Construction site', 'Building construction', 'Installation sites', 'Elevators'],
  },
  {
    title: 'Ports, Yards & Logistics',
    items: ['Container handling terminals', 'Shipbuilding yards', 'Open yards', 'Unloaders'],
  },
  {
    title: 'Warehousing & Storage',
    items: ['Warehouse', 'Repair shop'],
  },
  {
    title: 'Mining',
    items: ['Mines'],
  },
] as const

/** Client references printed as captions on the manual's winch photographs. */
export const clientReferences = [
  'Tata Steel, Jamshedpur',
  'Tata Steel',
  'Texmaco Rail & Engineering Limited, Kolkata',
] as const

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  // { id: 'why-us', label: 'Why Us' },
  // { id: 'industries', label: 'Industries' },
  { id: 'contact', label: 'Contact' },
] as const
