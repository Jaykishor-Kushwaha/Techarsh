export type ProductCategory = 'core' | 'springs'

export type Product = {
  slug: string
  code: string
  name: string
  category: ProductCategory
  short: string
  overview: string
  image: string
  gallery: string[]
  applications: string[]
  features: string[]
  specs: { label: string; value: string }[]
  materials: string[]
  configurations: string[]
  brochure: string
}

const commonGallery = [
  '/images/process-forming.png',
  '/images/process-welding.png',
  '/images/process-inspection.png',
  '/images/process-dispatch.png',
]

export const products: Product[] = [
  {
    slug: 'transformer-radiators',
    code: 'TR',
    name: 'Transformer Radiators',
    category: 'core',
    short: 'Pressed-steel radiators for power and distribution transformers conforming to IEEMA 9:1990 & DIN 42559.',
    overview:
      'Techarsh manufactures pressed-steel radiators for power and distribution transformers (up to 400 kV class) as per customer specifications and drawings. Every radiator is produced to an approved drawing with defined controls for material, forming, welding, dimensional accuracy, leak integrity, surface preparation and coating.',
    image: '/images/product-transformer-radiator.png',
    gallery: ['/images/product-transformer-radiator.png', '/images/product-panel-radiator.png', ...commonGallery],
    applications: [
      'Power transformers (up to 400 kV class)',
      'Distribution transformers',
      'Renewable-energy transformers (solar & wind)',
      'Industrial and utility transformer systems',
      'Custom OEM transformer designs',
    ],
    features: [
      '24-flute pressed-steel design for optimal oil flow and heat dissipation',
      'Conforms to IEEMA 9:1990 & DIN 42559 standards',
      'Internal cleaning with pressurised air, solvent cleaning & IS 10026 insulating varnish',
      'External degreasing, shot blasting to SA 2-1/2 and multi-coat painting (PS-3/4/5/8, C3–CX)',
      'Air pressure tested at 2 kg/cm² under water for 30 minutes',
      'Customer-specified identification, marking and export-grade packing',
    ],
    specs: [
      { label: 'Radiator width', value: '300 mm and 520 mm' },
      { label: 'Sheet thickness', value: '1.00 mm and 1.20 mm' },
      { label: 'Panel / flute design', value: '24-flute pressed-steel design' },
      { label: 'Centre-to-centre distance', value: '600 mm to 4,000 mm (500–3,500 mm standard)' },
      { label: 'Number of fins', value: 'Up to 40 fins' },
      { label: 'Standard fin pitches', value: '40, 45, 50, 60, 65 and 75 mm (customised if needed)' },
      { label: 'Offset', value: '130 mm / 131 mm offset design' },
      { label: 'Flange arrangement', value: 'With or without flange, subject to drawing' },
      { label: 'Standards', value: 'IEEMA 9:1990 & DIN 42559' },
      { label: 'Internal treatment', value: 'Pressurised air, solvent clean & IS 10026 varnish / transformer oil flush' },
      { label: 'External preparation', value: 'Degreasing & shot blasting to SA 2-1/2' },
      { label: 'Painting systems', value: 'Zinc / Zinc-Rich Primer, MIO, Epoxy & PU (PS-3/4/5/8; C3, C4, C5M, C5H, CX)' },
      { label: 'Standard integrity test', value: 'Air pressure at 2 kg/cm² under water for 30 minutes' },
    ],
    materials: [
      'Cold rolled carbon steel sheet (1.00 mm / 1.20 mm)',
      'Seamless / ERW header pipes',
      'Steel flanges & butterfly valves as specified',
    ],
    configurations: [
      'Header Type Radiators',
      'Swan-Neck Type Radiators',
      'Galvanised Radiators (HDG)',
      'Goose Neck Type Radiators',
      'Offset Radiators',
      'Welded Type Radiators',
      'Custom header pipes, valves, lifting & mounting arrangements',
    ],
    brochure: '/downloads/Techarsh_Company_Brochure.pdf',
  },
  {
    slug: 'corrugated-tanks',
    code: 'CT',
    name: 'Corrugated Tanks',
    category: 'core',
    short: 'Precision-engineered corrugated transformer tanks manufactured through a fully integrated in-house setup.',
    overview:
      'Techarsh manufactures precision-engineered corrugated transformer tanks through a fully integrated in-house production setup. From manufacturing corrugated fins to high-end laser cutting, CNC bending, welding, fabrication and painting, every critical process is performed under one roof. This ensures dimensional accuracy, superior surface finish, consistent quality and complete control over delivery schedules.',
    image: '/images/product-corrugated-tank.jpg',
    gallery: ['/images/product-corrugated-tank.jpg', ...commonGallery],
    applications: [
      'Hermetically sealed distribution transformers',
      'Power and distribution transformer OEMs',
      'Renewable-energy & compact substation transformers',
      'Custom tank assemblies to approved drawings',
    ],
    features: [
      'Integrated in-house corrugation, laser cutting, CNC bending, welding & painting',
      'Drawing, revision and bill-of-material review prior to manufacture',
      'Corrugation geometry & first-off inspection',
      'Fit-up, stage-wise dimensional and visual weld control',
      'Leak or pressure integrity testing to approved requirement',
      'Surface-preparation, paint-shade and DFT checks',
    ],
    specs: [
      { label: 'Panel width (W)', value: '500–1,600 mm' },
      { label: 'Sheet thickness (T)', value: '1.0–1.5 mm' },
      { label: 'Fin pitch (P)', value: '40–100 mm' },
      { label: 'Oil duct (O)', value: '6 mm' },
      { label: 'Number of fins (N)', value: '1–99' },
      { label: 'Total panel length (L)', value: 'Up to 3,000 mm' },
      { label: 'Fin height (H)', value: '50–400 mm' },
      { label: 'Front / rear edge (A/B)', value: 'Minimum 20 mm' },
    ],
    materials: [
      'Cold rolled steel sheet (1.0–1.5 mm) for corrugated fins',
      'Structural mild steel plates, top frames & bottom plates',
      'Bought-out accessories and interfaces as per drawing',
    ],
    configurations: [
      'Corrugated tank wall & complete tank assemblies',
      'Top frame, bottom plate & fabricated structural elements',
      'Lifting lugs, mounting arrangements & supports',
      'Nozzles, openings, brackets & connection features',
      'Surface-prepared & painted assemblies',
    ],
    brochure: '/downloads/Techarsh_Company_Brochure.pdf',
  },
  {
    slug: 'copper-jumpers',
    code: 'CJ',
    name: 'Copper Jumpers',
    category: 'core',
    short: 'Copper busbars, formed jumpers and conductive components built to approved customer drawings.',
    overview:
      'Techarsh manufactures copper busbars, formed jumpers and related conductive components to approved customer drawings. Controlled cutting, drilling, punching, bending and finishing help deliver dimensional consistency, accurate assembly and dependable electrical connections.',
    image: '/images/product-copper-jumpers.jpg',
    gallery: ['/images/product-copper-jumpers.jpg'],
    applications: [
      'Power & distribution transformer internal connections',
      'Switchgear and electrical panel assemblies',
      'Industrial & utility power equipment',
      'OEM electrical assembly kits',
    ],
    features: [
      'Cutting to approved length and profile',
      'Hole patterns, slots and end details as specified',
      'Controlled bend geometry for accurate assembly fit',
      'Deburring and edge finishing to agreed requirements',
      'Surface condition and treatment to purchase specification',
      'Part identification, batch packing and kit-wise supply',
    ],
    specs: [
      { label: 'Product scope', value: 'Copper busbars, formed & bent links, copper jumpers' },
      { label: 'Operations', value: 'Cutting, drilling, punching, slotting, bending & deburring' },
      { label: 'Surface treatment', value: 'As per purchase specification' },
      { label: 'Supply format', value: 'Part-identified, batch-packed or kit-wise' },
    ],
    materials: ['Electrical-grade copper flat / strip / flexible braided copper as specified'],
    configurations: [
      'Copper busbars',
      'Formed and bent copper links',
      'Copper jumpers',
      'Drilled, punched and slotted components per drawing',
    ],
    brochure: '/downloads/Techarsh_Company_Brochure.pdf',
  },
  {
    slug: 'automobile-springs',
    code: 'AS',
    name: 'Automobile Springs',
    category: 'springs',
    short: 'Open-coil helical springs offering strong resistance to linear compressive forces in automotive applications.',
    overview:
      'We offer Automobile Springs that are helical in shape and have an open coil. These compression springs apply an opposing force to compression along the axis, offering good resistance to linear compressing forces and efficiently storing significant amounts of mechanical energy. Available in different diameters and shapes as per customer specification.',
    image: '/images/product-automobile-springs.jpg',
    gallery: ['/images/product-automobile-springs.jpg'],
    applications: [
      'Automotive suspension & chassis assemblies',
      'Commercial & passenger vehicle components',
      'Heavy-duty mechanical energy storage',
      'OEM industrial & automotive assemblies',
    ],
    features: [
      'Open-coil helical spring geometry',
      'High resistance to linear compressive forces',
      'Efficient mechanical energy storage',
      'Available in customised diameters and shapes',
    ],
    specs: [
      { label: 'Spring type', value: 'Open-coil helical automobile spring' },
      { label: 'Dimensions', value: 'Custom diameters, wire sizes & shapes' },
      { label: 'Quality standard', value: 'ISO 9001:2015 certified manufacturing' },
      { label: 'Finish', value: 'Powder coated / oil tempered / as specified' },
    ],
    materials: ['High-grade spring steel alloys as per specification'],
    configurations: ['Standard cylindrical', 'Tapered / conical', 'Custom end profiles'],
    brochure: '/downloads/Techarsh_Company_Brochure.pdf',
  },
  {
    slug: 'coil-springs',
    code: 'CL',
    name: 'Coil Springs',
    category: 'springs',
    short: 'Constant-diameter open-coil helical springs for agricultural, railway, construction, mining and marine use.',
    overview:
      'A coil spring is an open-coil helical spring that offers resistance to an axial compressive force. Usually coiled as a constant-diameter cylinder, Techarsh coil springs serve a wide range of industrial and consumer markets including agricultural, railway, construction, mining, automotive and marine industries.',
    image: '/images/product-coil-springs.jpg',
    gallery: ['/images/product-coil-springs.jpg'],
    applications: [
      'Agricultural & farm machinery',
      'Railway rolling stock & track equipment',
      'Construction & mining equipment',
      'Automotive & marine industries',
    ],
    features: [
      'Constant-diameter cylindrical helical design',
      'Reliable axial compressive load resistance',
      'Built for harsh industrial environments',
      'Custom wire gauge, pitch and free length',
    ],
    specs: [
      { label: 'Spring type', value: 'Open-coil helical constant-diameter spring' },
      { label: 'Industries', value: 'Agriculture, railway, construction, mining, automotive, marine' },
      { label: 'Dimensions', value: 'As per approved customer drawing' },
      { label: 'Quality standard', value: 'ISO 9001:2015 certified manufacturing' },
    ],
    materials: ['Spring steel / corrosion-resistant steel alloys'],
    configurations: ['Ground or unground ends', 'Protective coating options', 'Batch or OEM supply'],
    brochure: '/downloads/Techarsh_Company_Brochure.pdf',
  },
  {
    slug: 'compression-springs',
    code: 'CS',
    name: 'Compression Springs',
    category: 'springs',
    short: 'Advanced CNC-wound compression springs engineered for strength, ductility and corrosion resistance.',
    overview:
      'Techarsh delivers a precision range of Compression Springs extensively used to resist compressive forces in electronic components, electrical switches, mechanical & oil seals, automobile components, hydraulic & pneumatic systems. Manufactured using advanced CNC spring machines, they are engineered with controlled coil spacing and high-temperature stability for long service life.',
    image: '/images/product-compression-springs.jpg',
    gallery: ['/images/product-compression-springs.jpg'],
    applications: [
      'Electrical switches & electronic components',
      'Mechanical & oil seals',
      'Automobile components',
      'Hydraulic & pneumatic systems',
    ],
    features: [
      'Manufactured on advanced CNC spring machines',
      'Strong, ductile and corrosion-resistant construction',
      'Engineered for high-temperature environments',
      'Controlled coil spacing to prevent mechanical stops',
    ],
    specs: [
      { label: 'Manufacturing', value: 'Advanced CNC spring forming' },
      { label: 'Operating range', value: 'High-temperature & industrial duty designs' },
      { label: 'Dimensions', value: 'Custom wire diameter, OD, length & pitch' },
      { label: 'Properties', value: 'High strength, ductility & corrosion resistance' },
    ],
    materials: ['Spring steel, stainless steel & special alloys'],
    configurations: ['Closed & ground ends', 'Closed & unground ends', 'Custom coatings & plating'],
    brochure: '/downloads/Techarsh_Company_Brochure.pdf',
  },
  {
    slug: 'spiral-springs',
    code: 'SS',
    name: 'Spiral Springs',
    category: 'springs',
    short: 'Precision-engineered flat-strip spiral springs for reverse and forward working applications.',
    overview:
      'Our precision-engineered spiral springs are available in various sizes to match demanding application requirements. Widely used in drilling machines, measuring tapes and weighing machines, these springs excel in reverse and forward working applications and are manufactured from optimum-quality raw material.',
    image: '/images/product-spiral-springs.jpg',
    gallery: ['/images/product-spiral-springs.jpg'],
    applications: [
      'Drilling machines & return mechanisms',
      'Measuring tapes & retractable reels',
      'Weighing machines & precision instruments',
      'Reverse & forward rotational assemblies',
    ],
    features: [
      'Tight concentric tempered steel strip coils',
      'Smooth forward and reverse working performance',
      'Optimum-quality raw material for long cycle life',
      'Available in customised widths, thicknesses and end hooks',
    ],
    specs: [
      { label: 'Spring type', value: 'Flat-strip spiral (power / clock) spring' },
      { label: 'Application duty', value: 'Reverse and forward working mechanisms' },
      { label: 'Dimensions', value: 'Custom strip width, thickness & coil count' },
      { label: 'Quality standard', value: 'ISO 9001:2015 certified manufacturing' },
    ],
    materials: ['Tempered high-carbon spring steel strip'],
    configurations: ['Open or housed spiral coils', 'Custom inner tabs & outer anchor hooks'],
    brochure: '/downloads/Techarsh_Company_Brochure.pdf',
  },
  {
    slug: 'torsion-springs',
    code: 'TS',
    name: 'Torsion Springs',
    category: 'springs',
    short: 'Durable helical torsion springs built to withstand rotational, lateral and angular torque forces.',
    overview:
      'We manufacture and supply durable Torsion Springs engineered to withstand twist and rotational forces as well as lateral and angular loads. Designed to maintain reliable torque characteristics across changing temperature and pressure conditions, our torsion springs are available in customised dimensions for long-term industrial service.',
    image: '/images/product-torsion-springs.jpg',
    gallery: ['/images/product-torsion-springs.jpg'],
    applications: [
      'Industrial hinges, levers & clamping mechanisms',
      'Electrical switchgear & mechanical actuators',
      'Automotive & heavy-machinery assemblies',
      'Custom rotational torque applications',
    ],
    features: [
      'Built to withstand twist, rotation, lateral & angular forces',
      'Reliable performance across varying temperatures & pressures',
      'Custom leg lengths, bend angles & coil counts',
      'Unparalleled service durability',
    ],
    specs: [
      { label: 'Spring type', value: 'Helical torsion spring' },
      { label: 'Load resistance', value: 'Rotational, twist, lateral & angular forces' },
      { label: 'Dimensions', value: 'Custom wire gauge, OD, coil count & leg angles' },
      { label: 'Quality standard', value: 'ISO 9001:2015 certified manufacturing' },
    ],
    materials: ['Spring steel & corrosion-resistant alloy wire'],
    configurations: ['Left-hand or right-hand wind', 'Straight, hinged or custom-bent legs'],
    brochure: '/downloads/Techarsh_Company_Brochure.pdf',
  },
]

export const coreProducts = products.filter((p) => p.category === 'core')
export const springProducts = products.filter((p) => p.category === 'springs')

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}
