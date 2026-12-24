import type { Metadata } from 'next'
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { company } from '@/lib/site'
import { InquiryForm } from '@/components/site/inquiry-form'
import { PageHero } from '@/components/site/page-hero'
import { Eyebrow } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'Contact & Request a Quote',
  description: 'Contact Techarsh Private Limited in Vadodara, Gujarat or request a quote for transformer radiators, corrugated tanks and copper jumpers.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  const details = [
    {
      icon: Mail,
      label: 'General & Support Email',
      value: `${company.email} / ${company.supportEmail}`,
      href: `mailto:${company.email}`,
    },
    {
      icon: Mail,
      label: 'Marketing & Admin Email',
      value: `${company.salesEmail} / ${company.adminEmail}`,
      href: `mailto:${company.salesEmail}`,
    },
    {
      icon: Phone,
      label: 'Call Us (24×7 Support)',
      value: `${company.phone} / ${company.secondaryPhones.map((p) => p.display).join(' / ')}`,
      href: company.phoneHref,
    },
    {
      icon: MapPin,
      label: 'Registered Office',
      value: `${company.address.line1}, ${company.address.city}-${company.address.postalCode}, ${company.address.region}, ${company.address.country}`,
    },
    {
      icon: MapPin,
      label: 'Factory Location',
      value: `${company.factoryAddress.line1}, ${company.factoryAddress.city}-${company.factoryAddress.postalCode}, ${company.factoryAddress.region}, ${company.factoryAddress.country}`,
    },
    { icon: ExternalLink, label: 'LinkedIn', value: 'Techarsh Private Limited', href: company.linkedin },
  ]
  return (
    <>
      <PageHero
        eyebrow="Contact — 24×7 Services Available"
        title="Talk to our engineering and sales team."
        description="If you have any general enquiries, we are available to hear from you. Or request a quote with your drawings and specifications."
        image="/images/factory-exterior.png"
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <Eyebrow>Company Information</Eyebrow>
            <h2 className="text-3xl font-bold text-navy">{company.legalName}</h2>
            <ul className="flex flex-col border-t border-border">
              {details.map((d) => (
                <li key={d.label} className="flex items-start gap-4 border-b border-border py-5">
                  <d.icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{d.label}</span>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="text-base text-navy hover:text-primary"
                        {...(d.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {d.value}
                      </a>
                    ) : (
                      <address className="text-base not-italic text-navy">{d.value}</address>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6 border border-border p-6 md:p-10 lg:col-span-7">
            <h2 className="text-2xl font-bold text-navy">General enquiry</h2>
            <InquiryForm kind="contact" />
          </div>
        </div>
      </section>

      <section id="quote" className="scroll-mt-20 bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Eyebrow>Request a Quote</Eyebrow>
            <h2 className="text-balance text-3xl font-bold leading-tight text-navy md:text-4xl">Share your specification.</h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Attach drawings, datasheets or specifications. Include panel dimensions, quantity and delivery location for a
              faster response.
            </p>
          </div>
          <div className="border border-border bg-background p-6 md:p-10 lg:col-span-8">
            <InquiryForm kind="quote" />
          </div>
        </div>
      </section>

      <section aria-label="Location map" className="h-[420px] bg-secondary">
        <iframe
          title="Techarsh Private Limited factory location"
          src={company.mapEmbedUrl}
          className="h-full w-full grayscale"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  )
}
