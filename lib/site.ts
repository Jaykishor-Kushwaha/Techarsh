export const siteUrl = 'https://www.techarsh.com'

export const company = {
  name: 'TECHARSH',
  legalName: 'Techarsh Private Limited',
  founded: '2007',
  certification: 'ISO 9001:2015',
  tagline: 'Trusted Performance',
  description:
    'Techarsh Private Limited, based in Vadodara, Gujarat, is an ISO 9001:2015 certified global manufacturer of high-performance transformer radiators, corrugated tanks, copper jumpers and precision-engineered transformer components since 2007.',
  email: 'info@techarsh.com',
  salesEmail: 'marketing@techarsh.com',
  supportEmail: 'support@techarsh.com',
  adminEmail: 'admin@techarsh.com',
  phone: '+91-9909978412',
  phoneHref: 'tel:+919909978412',
  secondaryPhones: [
    { display: '+91-9825033412', href: 'tel:+919825033412' },
    { display: '+91-6356815421', href: 'tel:+916356815421' },
  ],
  address: {
    line1: 'Survey No. 352, Kashipura Road, Por',
    city: 'Vadodara',
    postalCode: '391243',
    region: 'Gujarat',
    country: 'India',
  },
  factoryAddress: {
    line1: 'Block No. 352/1, Kashipura Road, Por',
    city: 'Vadodara',
    postalCode: '391243',
    region: 'Gujarat',
    country: 'India',
  },
  linkedin: 'https://www.linkedin.com/company/techarsh-private-limited/',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29569.89709013564!2d73.1362223625183!3d22.116932542149655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc1fceede7a09%3A0xa6b03adef9518644!2sTecharsh%20Private%20Limited!5e0!3m2!1sen!2sin!4v1790172069699!5m2!1sen!2sin',
  officeMapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.8129676715466!2d73.19197477356707!3d22.24717404482233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc42e206eaaab%3A0xc37f602881ca07fd!2sTECHARSH%20PVT%20LTD!5e0!3m2!1sen!2sin!4v1783241125421!5m2!1sen!2sin',
  mapQuery: 'Block No 352/1, Kashipura Road, Por, Vadodara 391243, Gujarat, India',
  brochure: '/downloads/Techarsh_Company_Brochure.pdf',
}

export type NavSubItem = {
  label: string
  href: string
  description?: string
  children?: { label: string; href: string }[]
}

export type NavItem = {
  label: string
  href: string
  children?: NavSubItem[]
}

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'Company Overview', href: '/about#overview', description: 'Delivering trusted performance since 2007' },
      { label: 'Vision & Mission', href: '/about#vision', description: 'Principles & core values behind our work' },
      { label: 'Infrastructure & Sustainability', href: '/about#infrastructure', description: '2 units, 1 Lakh sq.ft & 250 kW solar' },
    ],
  },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'Transformer Radiators', href: '/products/transformer-radiators' },
      { label: 'Corrugated Tanks', href: '/products/corrugated-tanks' },
      { label: 'Copper Jumpers', href: '/products/copper-jumpers' },
      {
        label: 'All Springs',
        href: '/products#springs',
        children: [
          { label: 'Automobile Springs', href: '/products/automobile-springs' },
          { label: 'Coil Springs', href: '/products/coil-springs' },
          { label: 'Compression Springs', href: '/products/compression-springs' },
          { label: 'Spiral Springs', href: '/products/spiral-springs' },
          { label: 'Torsion Springs', href: '/products/torsion-springs' },
        ],
      },
    ],
  },
  {
    label: 'Manufacturing',
    href: '/manufacturing',
    children: [
      { label: 'Manufacturing Capabilities', href: '/manufacturing#capabilities' },
      { label: 'Production Process', href: '/manufacturing#process' },
      { label: 'Infrastructure', href: '/manufacturing#facility' },
    ],
  },
  {
    label: 'Quality',
    href: '/quality',
    children: [
      { label: 'Quality Assurance', href: '/quality#assurance' },
      { label: 'Testing & Painting', href: '/quality#testing' },
      { label: 'Certifications', href: '/quality#certifications' },
    ],
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/contact' },
]
