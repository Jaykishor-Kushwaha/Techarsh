import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { company, siteUrl } from '@/lib/site'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Techarsh | Transformer Radiator Manufacturer India',
    template: '%s | Techarsh',
  },
  description:
    'Techarsh Private Limited is a transformer radiator manufacturer in India supplying transformer cooling radiators, panel, swan neck and flanged radiators to transformer OEMs, EPC contractors and power utilities worldwide.',
  keywords: [
    'Transformer Radiator Manufacturer',
    'Transformer Cooling Radiators',
    'Transformer Radiator Manufacturer India',
    'Transformer Radiator Supplier',
    'Transformer Radiator Panels',
    'Custom Transformer Radiators',
    'Transformer Cooling Solutions',
  ],
  openGraph: {
    type: 'website',
    siteName: company.legalName,
    title: 'Techarsh | Transformer Radiator Manufacturer',
    description: 'Precision-engineered transformer radiator solutions for global power infrastructure.',
    images: [{ url: '/images/hero-radiators.png', width: 1600, height: 900, alt: 'Transformer radiators' }],
  },
  twitter: { card: 'summary_large_image' },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#132a5c',
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.legalName,
  foundingDate: company.founded,
  url: siteUrl,
  email: company.email,
  telephone: company.phone,
  description: company.description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.line1,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    postalCode: company.address.postalCode,
    addressCountry: 'IN',
  },
  sameAs: [company.linkedin],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${manrope.variable} bg-background`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
