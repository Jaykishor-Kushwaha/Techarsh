import type { Metadata } from 'next'
import Image from 'next/image'
import { BadgeCheck, FileCheck2 } from 'lucide-react'
import { qualityChecks, surfaceTreatment } from '@/lib/content'
import { ButtonLink } from '@/components/site/button-link'
import { CtaSection } from '@/components/site/cta-section'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { Eyebrow, SectionHeading } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'Quality Assurance, Technical Data & Testing',
  description:
    'ISO 9001:2015 certified quality assurance, IEEMA 9:1990 & DIN 42559 compliance, SA 2-1/2 shot blasting, IS 10026 internal varnish and 2 kg/cm² underwater pressure testing.',
  alternates: { canonical: '/quality' },
}

const testing = [
  { name: 'Internal Treatment', image: '/images/process-inspection.png', text: surfaceTreatment.internal },
  { name: 'External Surface Prep & Painting', image: '/images/process-surface.png', text: surfaceTreatment.external },
  { name: 'Pressure & Coating Testing', image: '/images/quality-pressure.png', text: surfaceTreatment.testing },
]

const standards = [
  { title: 'ISO 9001:2015', subtitle: 'Quality Management System Certified' },
  { title: 'IEEMA 9:1990', subtitle: 'Indian transformer radiator standard' },
  { title: 'DIN 42559', subtitle: 'International pressed-steel radiator standard' },
  { title: 'IS 10026 / SA 2-1/2', subtitle: 'Internal insulating varnish & blast profile' },
]

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality & Technical Data"
        title="Quality Is Built Into Every Process."
        description="ISO 9001:2015 certified quality control from drawing review and material verification through underwater pressure testing, coating checks and final dispatch."
        image="/images/process-inspection.png"
        crumbs={[{ label: 'Quality' }]}
      />

      <section id="assurance" className="scroll-mt-20 bg-background py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Quality Management"
              title="Inspection at every stage."
              description="Quality at Techarsh begins with drawing review and incoming material verification and continues through final dispatch release."
            />
          </div>
          <ol className="flex flex-col border-t border-navy/15 lg:col-span-7">
            {qualityChecks.map((q, i) => (
              <Reveal as="li" key={q.name} delay={i * 0.06} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-navy/15 py-6 md:grid-cols-[4rem_1fr_1fr] md:items-baseline">
                <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-xl font-bold text-navy">{q.name}</h3>
                <p className="col-start-2 text-sm leading-relaxed text-muted-foreground md:col-start-3">{q.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="testing" className="scroll-mt-20 bg-secondary py-24 md:py-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 lg:px-10">
          <SectionHeading
            eyebrow="Painting & Testing Facilities"
            title="Treated and tested for demanding conditions."
            align="split"
            description="Every radiator is pressure tested with air at 2 kg/cm² under water for 30 minutes unless the approved customer specification requires otherwise."
          />
          <ul className="grid gap-6 md:grid-cols-3">
            {testing.map((t, i) => (
              <Reveal as="li" key={t.name} delay={i * 0.08} className="group flex flex-col bg-background">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={t.image || '/placeholder.svg'} alt={t.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-col gap-2 p-7">
                  <h3 className="text-lg font-bold text-navy">{t.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="certifications" className="scroll-mt-20 bg-background py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Eyebrow>Certifications & Standards</Eyebrow>
            <h2 className="text-3xl font-bold text-navy md:text-4xl">ISO 9001:2015 certified. Built to global standards.</h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Techarsh operates under ISO 9001:2015 quality systems and manufactures transformer radiators conforming to
              IEEMA 9:1990 and DIN 42559. Contact us for quality assurance plans, certificates and test report formats.
            </p>
            <div>
              <ButtonLink href="/contact" variant="navy">Request Quality Documents</ButtonLink>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {standards.map((c, i) => (
              <li key={c.title} className="flex min-h-40 flex-col justify-between gap-6 border border-border bg-secondary/40 p-6">
                {i < 2 ? <BadgeCheck className="size-6 text-primary" strokeWidth={1.5} aria-hidden /> : <FileCheck2 className="size-6 text-primary" strokeWidth={1.5} aria-hidden />}
                <div className="flex flex-col gap-1">
                  <p className="font-heading text-lg font-bold text-navy">{c.title}</p>
                  <p className="text-xs text-muted-foreground">{c.subtitle}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection image="/images/quality-pressure.png" />
    </>
  )
}
