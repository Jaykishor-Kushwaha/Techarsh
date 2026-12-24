import Link from 'next/link'
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { company } from '@/lib/site'
import { Logo } from './logo'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Manufacturing', href: '/manufacturing' },
  { label: 'Quality', href: '/quality' },
  { label: 'Contact', href: '/contact' },
]

const productLinks = [
  { label: 'Transformer Radiators', href: '/products/transformer-radiators' },
  { label: 'Corrugated Tanks', href: '/products/corrugated-tanks' },
  { label: 'Copper Jumpers', href: '/products/copper-jumpers' },
  { label: 'All Springs', href: '/products#springs' },
  { label: 'Company Brochure (PDF)', href: company.brochure },
]

function FooterList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">{title}</h2>
      <ul className="flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-navy-foreground/70 transition-colors hover:text-navy-foreground">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-12 lg:px-10">
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Logo tone="light" />
          <p className="max-w-sm text-sm leading-relaxed text-navy-foreground/70">{company.description}</p>
        </div>
        <div className="lg:col-span-2">
          <FooterList title="Quick Links" links={quickLinks} />
        </div>
        <div className="lg:col-span-3">
          <FooterList title="Products" links={productLinks} />
        </div>
        <div className="flex flex-col gap-5 lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">Contact</h2>
          <ul className="flex flex-col gap-4 text-sm text-navy-foreground/70">
            <li>
              <a href={`mailto:${company.email}`} className="flex items-start gap-3 hover:text-navy-foreground">
                <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.phoneHref} className="flex items-start gap-3 hover:text-navy-foreground">
                <Phone className="mt-0.5 size-4 shrink-0" aria-hidden />
                {company.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
              <address className="not-italic">
                {company.address.line1}, {company.address.city} - {company.address.postalCode}, {company.address.region}, {company.address.country}
              </address>
            </li>
            <li>
              <a
                href={company.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-navy-foreground"
              >
                <ExternalLink className="mt-0.5 size-4 shrink-0" aria-hidden />
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-navy-foreground/50 md:flex-row md:justify-between lg:px-10">
          <p>
            {'© '}
            {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>Transformer radiator manufacturer — India</p>
        </div>
      </div>
    </footer>
  )
}
