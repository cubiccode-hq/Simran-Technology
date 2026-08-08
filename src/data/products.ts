import type { Product, ProductCategory, RangeItem } from './types'

export const categories: { id: ProductCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'hoists', label: 'Hoists' },
  { id: 'cranes', label: 'Overhead & Gantry Cranes' },
  { id: 'winches', label: 'Winches' },
  { id: 'components', label: 'Crane Components' },
]

/**
 * Transcribed from the Simran Technology "Cranes & Components" manual.
 * Descriptions, features, applications and specification tables reproduce the
 * source text; photograph captions are reproduced as printed.
 */
export const products: Product[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'electric-wire-rope-hoists',
    name: 'Electric Wire Rope Hoists',
    category: 'hoists',
    tagline: 'Wide range — 1T to 20T, manufactured as per IS : 3938 & 807.',
    image: 'hoist-wire-rope.webp',
    imageAlt: 'Electric wire rope hoist with yellow rope drum housing and lower hook block',
    imageStyle: 'cutout',
    metric: { value: '1T – 20T', label: 'Capacity range' },
    features: [
      'Wide range - 1T to 20T',
      'Seamless pipe for rope drum',
      'Compact and optimized design',
      'Low head room',
      'Manufactured as per IS : 3938 & 807',
      'Reliable electrical components',
      'Durability',
      'Adjustable mounting',
      'High tensile strength rope',
    ],
    optional: [
      'Variable speed control',
      'Radio remote control',
      'Best in class electrical panel',
      'Flame proof',
      'Disc brake',
      'Unconditional warranty',
      'Safety limit for upper/Lower travel',
    ],
    applications: [
      'Construction site',
      'Heavy Fabrication work',
      'Manufacturing plant',
      'Chemical plant',
      'Warehouse',
      'Steel plant',
    ],
    standards: ['IS 3938', 'IS 807'],
    details: [
      {
        title: 'Rope Drum and Guide',
        body: 'Seamless pipes are used for drums. Hoist are equipped with rope guides.',
      },
      {
        title: 'Gearbox',
        body: 'Gearbox used in the crane are totally enclosed in dust proof construction. Alloy steel hobbled teeth helical spur gears are used with solid pinions running on ball/ roller bearing.',
      },
      {
        title: 'Control Panel',
        body: 'Control panels consists of standard make of heavy-duty contractors, overload relay, transformers and other associated equipments. All Hoists are suitable for three phases 415 V + -10%, 50Hz, AC Supply.',
      },
      {
        title: 'Brakes',
        body: 'Electromagnetic AC Disc shoe type spring loaded brakes are used for heavy duty operation. Brakes are mounted on the non-driving end of the motor and are easily accessible.',
      },
    ],
    gallery: [
      { src: 'hoist-wire-rope-g1.webp', alt: 'Curvature wire rope hoist', caption: 'Curvature Wire Rope Hoist' },
      {
        src: 'hoist-wire-rope-g2.webp',
        alt: 'Flame proof electric wire rope hoist',
        caption: 'Flame Proof Electric Wire Rope Hoist',
      },
      {
        src: 'hoist-wire-rope-g3.webp',
        alt: 'Electric wire rope hoist with cross travelling',
        caption: 'Electric Wire Rope Hoist with Cross Travelling — Capacity 10 Ton, Lifting Height 47 Meter',
      },
    ],
    keywords: ['wire rope', 'hoist', 'flame proof', 'radio remote', 'disc brake', 'rope drum'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'modular-wire-rope-hoists',
    name: 'Modular Wire Rope Hoists',
    category: 'hoists',
    tagline: 'Modular hoist platform offered in 3000, 5000 and 10000 KG capacities.',
    image: 'hoist-modular.webp',
    imageAlt: 'Modular wire rope hoist frame with twin geared motors and hook block',
    imageStyle: 'cutout',
    metric: { value: '3000 – 10000 KG', label: 'Capacity' },
    specTables: [
      {
        title: 'Dimensions',
        columns: ['Category', 'Height of Lift', 'Headroom (A)', 'Overall Width (B)', 'Side to Side Width (C)'],
        rows: [
          ['3000 KG', '6 MTR', '1000 MM', '1023 MM', '810 MM'],
          ['5000 KG', '6 MTR', '1350 MM', '1054 MM', '811 MM'],
          ['10000 KG', '6 MTR', '1400 MM', '1273 MM', '979 MM'],
        ],
      },
      {
        title: 'Technical Specifications',
        columns: ['Capacity', '3000 KG', '5000 KG', '10000 KG'],
        rows: [
          ['Rope Diameter', '10 MM', '12 MM', '16 MM'],
          ['Lifting Motor Power', '5 HP', '7.5 HP', '12.5 HP'],
          ['Lifting Speed (m/min)', '4 MPM', '3.3 MPM', '2.7 MPM'],
          ['CT Motor Power', '0.5 HP', '0.75 HP', '1 HP'],
          ['CT Speed (m/min)', '14 MPM', '14 MPM', '11 MPM'],
          ['Brake Type IN HT', 'DC EM DISC BRAKE', 'DC EM DISC BRAKE', 'DC EM DISC BRAKE'],
        ],
      },
    ],
    gallery: [
      { src: 'hoist-modular-g1.webp', alt: 'Modular wire rope hoist', caption: 'Modular Wire Rope Hoist' },
      { src: 'hoist-modular-g2.webp', alt: 'Modular wire rope hoist assembly', caption: 'Modular Wire Rope Hoist' },
      {
        src: 'hoist-modular-g3.webp',
        alt: 'Modular hoist fitted with HT gearbox and disc brake',
        caption: 'With HT Gearbox Elecon (PBL), with HT Brake DC EM Disc Brake — Intorq (Made in Germany)',
      },
    ],
    keywords: ['modular', 'wire rope', 'hoist', 'elecon', 'intorq', 'disc brake', 'headroom'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'low-headroom-wire-rope-hoists',
    name: 'Low Headroom Wire Rope Hoists',
    category: 'hoists',
    tagline: 'Powerful lifting in a compact form where vertical space is at a premium.',
    image: 'hoist-low-headroom.webp',
    imageAlt: 'Low headroom wire rope hoist with yellow branded housing',
    imageStyle: 'cutout',
    description: [
      'Designed for spaces with limited headroom, our Low Headroom Wire Rope Hoist delivers powerful lifting capabilities in a compact form. Engineered for efficiency and reliability, it is the ideal solution for workshops, warehouses, and industrial environments where vertical space is at a premium.',
      'Our Low Headroom Wire Rope Hoist is specifically built to operate in areas with restricted vertical clearance. Combining robust construction with compact design, it ensures safe, smooth, and space-efficient lifting for demanding industrial applications.',
      "Maximize performance in minimal space — the Low Headroom Wire Rope Hoist is crafted for precision lifting in low-clearance environments. Built with cutting-edge engineering and superior durability, it's the smart choice for modern material handling.",
    ],
    gallery: [
      {
        src: 'hoist-low-headroom-g1.webp',
        alt: 'Low headroom wire rope hoist',
        caption: 'Low Headroom Wire Rope Hoist',
      },
      {
        src: 'hoist-low-headroom-g2.webp',
        alt: 'Low headroom wire rope hoist with control box',
        caption: 'Low Headroom Wire Rope Hoist',
      },
      {
        src: 'hoist-low-headroom-g3.webp',
        alt: 'Low headroom wire rope hoist assembly detail',
        caption: 'Low Headroom Wire Rope Hoist',
      },
    ],
    keywords: ['low headroom', 'compact', 'wire rope', 'hoist', 'restricted clearance', 'workshop'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'electric-chain-hoists',
    name: 'Electric Chain Hoists',
    category: 'hoists',
    tagline: 'Low headroom mechanisms with compact construction, quick installation and low cost.',
    image: 'hoist-chain.webp',
    imageAlt: 'Electric chain hoist with orange body, trolley and load chain',
    imageStyle: 'cutout',
    metric: { value: '0.5T – 10T', label: 'Capacity range' },
    description: [
      'Electric chain hoists are low headroom mechanisms with a compact construction, low headroom & low profile, quick installation, and low cost. Electric chain hoists include a single motor and dual hook hoist design that allows for simultaneous movement of two hooks, as well as well-balanced, high stability, and safety, making them ideal for handling items with two lifting points and goods and weights that require balance when raising.',
    ],
    features: [
      'Wide range - 0.5 T to 10 T',
      'Light weight',
      'Grade 80 Alloy load chain',
      'Anti-corrosive powder coated zinc plated parts',
      'Standard Electric motor with Magnetic Brake',
      'Compact and optimized design',
      'Chain sprocket type drive',
    ],
    optional: ['Single speed / Dual speed', 'Single phase / Duel phase', 'Unconditional warranty'],
    details: [
      {
        title: 'Heavy Duty Motor',
        body: 'Design for tough working conditions. Temperature control system. Special voltage available. 3-phase model as a standard.',
      },
      {
        title: 'Trolley',
        body: 'Reliable technique. Mechanical interlocked. Heavy-duty contactors.',
      },
      {
        title: 'Suspension Bracket',
        body: 'The removable, hinged suspension bracket is designed for easy suspension and removal of the hoist.',
      },
      {
        title: 'Forged Carbon Steel Hook',
        body: 'Heavy duty hook latches are standard. Bottom hook will swivel 360 degree. Under excessive loads will open gradually and not fracture.',
      },
      {
        title: 'Brake',
        body: 'Disc type electro magnetic brake system for steady operation and long life. Maximum safety. New advance brake design. Asbestos free brake lining with a long service life. Unique availability. Maintenance free.',
      },
      {
        title: 'Chain',
        body: 'High Strength, corrosion and wear resistant load chain. Certified to ISO 9001—2015. Uses unique technology to greatly increase resistance to fatigue and wear.',
      },
      {
        title: 'Chain Wheel',
        body: 'Made of hardened steel. Deep groove pockets fully support the load chain during operation. Reduces vibration and chain wear.',
      },
    ],
    specs: [
      { label: 'Brake', value: 'Electromagneric Brake with Double Side Brake Lining' },
      { label: 'Capacity Range', value: '0.5 Ton to 10 Ton' },
      { label: 'Chain', value: 'BS EN 813-7' },
      { label: 'Chain Containers', value: 'Fabric, plastic or steel' },
      { label: 'Chain Falls', value: 'Single chain fall or Double chain fall' },
      { label: 'Classification', value: 'FMS Class 1m, 2m, 3m, 4m' },
      { label: 'Conformance', value: 'CE' },
      { label: 'Control Pendants', value: 'Single/Dual Speed : 2-Button when emergency On/OFF' },
      { label: 'Control Voltage', value: '48V, 50Hz, AC Supply' },
      { label: 'Duty Cycle', value: 'Single Speed - 60% ED / Dual Speed - 42/20% ED' },
      { label: 'Hoist Motor Control', value: 'Pole Changing' },
      { label: 'Lifting Speed', value: '4/1, 5/1.25, 8/2, 10/2.5 m/min' },
      { label: 'Mounting', value: 'Hook, Lug or trolley' },
      { label: 'Operating Conditions', value: '10° to + 50° C' },
      { label: 'Overload Protection', value: 'Slipping Clutch' },
      { label: 'Power Supply', value: '3 Phase, 380 - 415 V, 50Hz' },
      { label: 'Ratings', value: 'Hoist - IP55 / Pendant - IP65' },
      { label: 'Standard Lift', value: '3 meters (longer lifts available)' },
      { label: 'Standard Pendant Drop', value: '1m less than lift (longer drops available)' },
      { label: 'Temperature Control of Motors', value: 'Thermistor' },
      { label: 'Travel Speed', value: '25/6 m/min' },
    ],
    gallery: [
      {
        src: 'hoist-chain-photo.webp',
        alt: 'Electric chain hoist with load chain, chain container and pendant control',
        caption: 'Electric Chain Hoist',
      },
    ],
    keywords: ['chain hoist', 'grade 80', 'pendant', 'trolley', 'ip55', 'slipping clutch', 'sprocket'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'single-girder-crane',
    name: 'Single Girder Crane',
    category: 'cranes',
    tagline: 'Cost-effective EOT cranes with low dead weight and greater floor coverage.',
    image: 'crane-single-girder.webp',
    imageAlt: 'Single girder EOT crane bridge with hoist trolley and end carriages',
    imageStyle: 'cutout',
    metric: { value: 'Up to 20000 kgs', label: 'Capacity' },
    description: [
      'Single Girder Cranes are designed and made in accordance with the duty classification as per IS-3177 and IS-4137. These EOT Cranes are known for providing cost-effective solutions due to their low dead weight. Electric Overhead Cranes are designed and manufactured with adequate factor of safety in compliance with the IS-807. Moreover, these cranes provide greater floor coverage than any other type of cranes. Main features of this crane are main bridge girder, End carriages and hoisting unit either electrically operated hoist or manual operated chain pulley block.',
    ],
    standards: ['IS 3177', 'IS 4137', 'IS 807'],
    specs: [
      { label: 'Capacity', value: 'Up to 20000 kgs.' },
      { label: 'Span', value: 'Up to 30 mtrs.' },
      { label: 'Long Travel speed', value: 'Up To 30 mtrs/min' },
      { label: 'Cross Travel speed', value: 'Up To 15 mtrs/min.' },
    ],
    gallery: [
      {
        src: 'crane-single-girder-g1.webp',
        alt: 'Installed single girder EOT crane in an industrial shed',
        caption: 'Single Girder EOT Crane — installed',
      },
      {
        src: 'crane-single-girder-g2.webp',
        alt: 'Single girder crane spanning a factory bay',
        caption: 'Single Girder EOT Crane — installed',
      },
      {
        src: 'crane-single-girder-g3.webp',
        alt: 'Single girder crane runway inside a warehouse',
        caption: 'Single Girder EOT Crane — installed',
      },
    ],
    keywords: ['single girder', 'eot', 'overhead crane', 'bridge', 'span', 'chain pulley block'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'double-girder-crane',
    name: 'Double Girder Crane',
    category: 'cranes',
    tagline: 'Customisable double girder EOT cranes built from supreme quality components.',
    image: 'crane-double-girder.webp',
    imageAlt: 'Double girder EOT crane with walkway, crab unit and end carriages',
    imageStyle: 'cutout',
    metric: { value: 'Up to 100000 kgs', label: 'Capacity' },
    description: [
      'In sync with predefined quality standards, we manufacture, export and supply a wide range of Double Girder EOT Crane. The crane is manufactured using supreme quality components and sophisticated machinery under the vigilance of adroit experts in tandem with market set quality seeds. Offered crane can be customized in various specifications as per the requirement of the clients. Provided crane is highly appreciated as it can hold the object for more time as compared to other cranes.',
    ],
    specs: [
      { label: 'Capacity', value: 'Up to 100000 kgs.' },
      { label: 'Span', value: 'Up to 30 mtrs.' },
      { label: 'Long Travel speed', value: 'Up To 30 mtrs/min' },
      { label: 'Cross Travel speed', value: 'Up To 15 mtrs/min.' },
    ],
    gallery: [
      {
        src: 'crane-double-girder-g1.webp',
        alt: 'Double girder EOT crane installed in a fabrication shop',
        caption: 'Double Girder EOT Crane — installed',
      },
      {
        src: 'crane-double-girder-g2.webp',
        alt: 'Double girder crane spanning an industrial building',
        caption: 'Double Girder EOT Crane — installed',
      },
      {
        src: 'crane-double-girder-g3.webp',
        alt: 'Double girder crane runway in a workshop',
        caption: 'Double Girder EOT Crane — installed',
      },
    ],
    keywords: ['double girder', 'eot', 'overhead crane', 'customized', 'heavy duty', 'export'],
  },



  /* ------------------------------------------------------------------ */
  {
    id: 'jib-crane',
    name: 'Jib Crane',
    category: 'cranes',
    tagline: 'Wall or pillar mounted jib with rotation up to 360 degree.',
    image: 'crane-jib.webp',
    imageAlt: 'Floor-mounted pillar jib crane with hoist trolley on the boom',
    imageStyle: 'cutout',
    metric: { value: '360°', label: 'Rotation' },
    description: [
      'Jib crane is a type of crane where a horizontal member, supporting moveable hoist, is Fixed to a wall or to a Floor-mounted pillar. They are useful especially for loading or unloading work pieces or machine tools or even loading or unloading of trucks. Dedicated jib cranes for a single workstation or group of workstations allows for efficient material handling by reducing wait time for an overhead crane. Jib cranes are used in industrial premises. The jib may swing through an arc, to give additional lateral movement or be Fixed.',
      'We design and manufacture such Jib Cranes to suit specific client requirements.',
      'Electric Wire Rope Hoists or Chain Hoists do the lifting and moving duty on these Jib Cranes.',
    ],
    features: [
      'Lighter in weight',
      'Less maintenance',
      'Suitable for critical shifting',
      'Easy mobility',
      'Rotation up to 360 degree',
    ],
    applications: ['Unloaders', 'Building construction', 'Repair shop', 'Stock yard', 'Tool rooms'],
    gallery: [
      {
        src: 'crane-jib-g1.webp',
        alt: 'Jib crane installed inside a workshop alongside an overhead crane',
        caption: 'Jib Crane — workshop installation',
      },
    ],
    keywords: ['jib', 'pillar', 'wall mounted', '360', 'workstation', 'swing', 'slewing'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'electric-winch',
    name: 'Electric Winch',
    category: 'winches',
    tagline: 'Lifting and pulling for construction sites, mines, factories, elevators and installation sites.',
    image: 'winch-electric.webp',
    imageAlt: 'Electric winch machine with gearbox, motor and rope drum on a yellow base frame',
    imageStyle: 'cutout',
    metric: { value: '0.5t – 80t', label: 'Rated load' },
    description: [
      'Electric winch is for lifting and pulling operations in construction sites, mines, factories, Elevators and installation sites.',
      'Electric winch is a reliable and cost-effective product, it is designed for many liftings and pulling applications. Powered by electricity, this type of winch provides convenient operation, excellent safety, and low operational cost.',
      'Our Winch Machine are made under strong quality control to ensure safety.',
      'If you are looking for an electric winch machine, just contact us. Our winch professionals are here, to help you choose the right winch for your application.',
    ],
    features: [
      'Electric Winch Machines are designed as per IS-9507-1979 and are suitable for heavy Duty applications.',
      'Seamless pipe is used for Rope drum',
      'Plain drum or Threaded drum available as per client requirement',
      'Single drum and Double drum winch available as per client requirement',
      'Single speed or Dual speed available as per client re-equipment.',
    ],
    standards: ['IS 9507 : 1979'],
    details: [
      {
        title: 'Range',
        body: 'The rated load capacity ranges from 0.5t to 80 tons, and the working speed is in the range of 2-30m/min. Winding Capacity from 3 Meter to 1000 M. Electromagnetic/Elector Hydraulic thruster, Double Shoe Type Brake and Hand Operated brake provided as per requirement. All Machines are tasted at 25% overload. Reputed make Panel is used as per client requirement.',
      },
    ],
    specs: [
      { label: 'Rated load capacity', value: '0.5t to 80 tons' },
      { label: 'Working speed', value: '2 - 30 m/min' },
      { label: 'Winding capacity', value: '3 Meter to 1000 M' },
      { label: 'Overload test', value: 'All Machines are tasted at 25% overload' },
      { label: 'Drum options', value: 'Plain drum or Threaded drum' },
      { label: 'Configuration', value: 'Single drum and Double drum' },
    ],
    gallery: [
      {
        src: 'winch-electric-g1.webp',
        alt: 'Electric double drum winch machine on an orange base frame',
        caption:
          'Electric Double Drum Winch Machine — Capacity 25 MT, Pulling 80 Mtr, Wire Rope Dia 20 MM. Supplied to Texmaco Rail & Engineering Limited, Kolkata',
      },
      {
        src: 'winch-electric-g2.webp',
        alt: 'Five ton capacity electric winch machine',
        caption:
          '5 Ton Capacity Electric Winch Machine, 100 Mtr Lift, Class IV Duty. Supplied to Tata Steel, Jamshedpur',
      },
      {
        src: 'winch-electric-g3.webp',
        alt: 'Fifteen ton capacity electric winch machine',
        caption:
          'Electric Winch Machine 15 Ton Capacity, 300 Mtr Lifting, Class IV Duty. Supplied to Tata Steel',
      },
      {
        src: 'winch-double-drum-g1.webp',
        alt: 'Fifteen ton winch machine with pulley and locking hook arrangement',
        caption:
          '15 Ton Winch Machine, Class 4 Duty. Specially made for Tata Steel with pulley and locking hook arrangement',
      },
      {
        src: 'winch-double-drum-g2.webp',
        alt: 'Fifteen ton two hundred metre electric winch in production',
        caption: 'Work in process — 15 Ton, 200 Mtr Electric Winch',
      },
      {
        src: 'winch-double-drum-g3.webp',
        alt: 'Five ton winch machine with planetary gear box',
        caption: '5 Ton Winch Machine, Planetary Gear Box, 100 Meter Wire Rope Dia',
      },
    ],
    keywords: ['winch', 'pulling', 'drum', 'planetary', 'tata steel', 'texmaco', 'mines', 'thruster'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'crab',
    name: 'Crab',
    category: 'components',
    tagline: 'Compact crab unit with articulated end carriage joints and two direct drive cross travel motors.',
    image: 'crab.webp',
    imageAlt: 'Wire rope double girder crab unit with rope drum, gearbox and hook block',
    imageStyle: 'cutout',
    metric: { value: '1t – 50t', label: 'Load capacity' },
    description: [
      'A compact designed crab unit for the various load capacity range, with articulated end carriage joints ensuring positive contact of all four wheels with the track, with two direct drive cross travel motors. Load capacity range: 1t to 50t',
      'Absolute reliability is one of the most important features for a wire rope hoist. To ensure the highest possible reliability levels in everyday operation, our crane systems are made to the most stringent quality standards. Electric crab are produced using the most advanced technology available and continue to bear witness to their reliability, safety and durability year after year, from motor to rope, gearbox, brakes and electrical and electronic systems. Apart from quality, versatility is an outstanding feature of electric crab. These units cover an extremely wide load capacity range, from 1,000kg to 50 tonnes. And the comprehensive standard equipment means that even a standard electric crab is a versatile unit right from the start. Additional equipment is also available for special applications.',
    ],
    gallery: [
      { src: 'crab-g1.webp', alt: 'Crab unit under assembly in the workshop', caption: 'Crab — in production' },
      { src: 'crab-g2.webp', alt: 'Yellow crab frame with rope drum fitted', caption: 'Crab — in production' },
      { src: 'crab-g3.webp', alt: 'Crab unit with cross travel wheels', caption: 'Crab — in production' },
    ],
    keywords: ['crab', 'cross travel', 'articulated', 'end carriage', 'rope drum', 'trolley'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'end-carriage-wheel-assembly',
    name: 'End Carriage & Wheel Assembly',
    category: 'components',
    tagline: 'End carriages and wheel assemblies for cranes, gantries and semi-gantry cranes.',
    image: 'end-carriage.webp',
    imageAlt: 'Motorised crane end carriage with geared travel motor and wheels',
    imageStyle: 'cutout',
    description: [
      'If your cranes require end carriages, wheel assembly, Simran Technology is ready to deliver. We design and build industry-leading end carriages, wheel assembly for cranes, gantries, and semi-gantry cranes.',
      'Our supported and suspended end carriages, standardized wheel assembly are ideal for single-girder cranes, double-girder cranes, transfer carts and other industrial applications.',
      'Powered by motor-gearboxes which are designed exclusively for use on cranes and lifting machinery. Also is possible to install commercial motor-gearboxes.',
      'We design and manufacture end carriages for single and double girder cranes that offer gradual acceleration and smooth braking, with minimum noise. Our proven design of travel gear motors can be leverages on cross-travel and long-travel motions.',
    ],
    details: [
      {
        title: 'Wheel Assembly',
        body: 'Our wheel assembly are ideal for gantry and semi-gantry cranes, and are available in a wide range of wheelbases, wheel channels and diameters to suit your unique requirements.',
      },
    ],
    specs: [
      {
        label: 'Wheel diameters',
        value: 'D100, D125, D160, D250, D315, D400, D500, D630, D800',
      },
      { label: 'Suitable for', value: 'Single-girder cranes, double-girder cranes, transfer carts' },
    ],
    gallery: [
      {
        src: 'wheel-assembly.webp',
        alt: 'Crane wheel assembly with bearing housings',
        caption: 'Wheel Assembly',
      },
      { src: 'gear-wheel.webp', alt: 'Geared crane travel wheel', caption: 'Geared Wheel' },
    ],
    keywords: ['end carriage', 'wheel', 'gantry', 'transfer cart', 'travel motor', 'wheelbase'],
  },  /* ------------------------------------------------------------------ */
  {
    id: 'goliath-crane',
    name: 'Goliath Crane',
    category: 'cranes',
    tagline: 'Self-supporting gantry cranes running on ground-level rails — no runway structure needed.',
    image: 'crane-goliath.webp',
    imageAlt: 'Goliath gantry crane installed outdoors over a fabrication yard',
    imageStyle: 'photo',
    description: [
      'Goliath Cranes, also known as Gantry Cranes, are among the most versatile and robust lifting solutions used in industrial environments where overhead crane systems are impractical or unavailable. These cranes are self-supporting structures that run on rails installed at ground level, eliminating the need for a runway structure or building columns. Our Goliath Cranes are engineered with precision and manufactured using high-grade materials to ensure long-term reliability, smooth operation, and high performance under demanding conditions.',
      'Our cranes are designed to handle medium to ultra-heavy loads with ease and are widely deployed in open yards, fabrication units, shipbuilding yards, construction sites, and container handling terminals. Their modular construction allows for cost-effective installation and easy maintenance, while the use of advanced control systems ensures operational safety and efficiency.',
    ],
    applications: [
      'Open yards',
      'Fabrication units',
      'Shipbuilding yards',
      'Construction sites',
      'Container handling terminals',
    ],
    gallery: [
      {
        src: 'crane-goliath-g1.webp',
        alt: 'Goliath gantry crane erected beside a water channel',
        caption: 'Goliath Crane — site installation',
      },
      {
        src: 'crane-goliath-g2.webp',
        alt: 'Goliath gantry crane outside an industrial building',
        caption: 'Goliath Crane — site installation',
      },
      {
        src: 'crane-goliath-g3.webp',
        alt: 'Goliath gantry crane over a pipe handling yard',
        caption: 'Goliath Crane — site installation',
      },
    ],
    keywords: ['goliath', 'gantry', 'yard', 'shipbuilding', 'container', 'rails', 'ultra-heavy'],
  },
]

/**
 * Additional material handling equipment listed on the Simran Technology
 * product brochure sheets. Names are reproduced exactly as printed.
 */
export const materialHandlingRange: RangeItem[] = [
  { name: 'EOT Single Girder Crane', image: 'mh-eot-single-girder.webp' },
  { name: 'EOT Double Girder Crane', image: 'mh-eot-double-girder.webp' },
  { name: 'Heavy Industrial Crane (EOT)', image: 'mh-heavy-industrial-crane.webp' },
  { name: 'Industrial Zip Crane', image: 'mh-industrial-zip-crane.webp' },
  { name: 'Electric Mini Crane', image: 'mh-electric-mini-crane.webp' },
  { name: 'Wire Rope Hoist', image: 'mh-wire-rope-hoist.webp' },
  { name: 'Electric Wire Rope Hoist', image: 'mh-electric-wire-rope-hoist.webp' },
  { name: 'Electric Chain Hoist', image: 'mh-electric-chain-hoist.webp' },
  { name: 'Chain Pully Block', image: 'mh-chain-pulley-block.webp' },
  { name: 'Wire Rope Double Gurder Crab', image: 'mh-double-girder-crab.webp' },
  { name: 'Motorised End Carriage', image: 'mh-motorised-end-carriage.webp' },
  { name: 'Hydraulic Hand Pallet', image: 'mh-hydraulic-hand-pallet.webp' },
  { name: 'Hydraulic Stakcers', image: 'mh-hydraulic-stackers.webp' },
  { name: 'Goods Lift', image: 'mh-goods-lift.webp' },
  { name: 'Weigh Bridge', image: 'mh-weigh-bridge.webp' },
  { name: 'Platform Scale', image: 'mh-platform-scale.webp' },
  { name: 'Hanging Scale', image: 'mh-hanging-scale.webp' },
  { name: 'High Accuracy Electronic Weighing Scale', image: 'mh-weighing-scale.webp' },
]
