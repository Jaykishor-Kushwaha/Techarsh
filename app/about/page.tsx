import type { Metadata } from 'next'
import Image from 'next/image'
import { Check, Leaf, Sun } from 'lucide-react'
import { coreValues, galleryImages, whyTecharsh } from '@/lib/content'
import { CtaSection } from '@/components/site/cta-section'
import { Gallery } from '@/components/site/gallery'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { Eyebrow, SectionHeading } from '@/components/site/section-heading'
import { Stats } from '@/components/site/stats'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Techarsh Private Limited — ISO 9001:2015 certified transformer radiator, corrugated tank and copper jumper manufacturer in Vadodara, Gujarat since 2007.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us — Since 2007"
        title="Trusted Performance. Engineered Worldwide."
        description="Techarsh Private Limited is a leading manufacturer of high-quality transformer components, delivering reliable solutions from Vadodara, Gujarat since 2007."
        image="/images/factory-exterior.png"
        crumbs={[{ label: 'About Us' }]}
      />

      <section id="overview" className="scroll-mt-20 bg-background py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <Reveal className="flex flex-col gap-6 lg:col-span-6">
            <Eyebrow>Company Overview</Eyebrow>
            <h2 className="text-balance text-4xl font-bold leading-[1.08] text-navy md:text-5xl">
              Delivering reliable transformer solutions since 2007.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-6 text-lg leading-relaxed text-muted-foreground lg:col-span-6">
            <p>
              Techarsh Private Limited is a leading manufacturer of high-quality transformer components, delivering reliable
              solutions since 2007. Backed by advanced manufacturing technology, modern infrastructure and stringent quality
              systems, we cater to customers across India and global markets.
            </p>
            <p>
              Our expertise spans Transformer Radiators, Corrugated Tanks, Copper Jumpers and Industrial Springs. With a
              strong commitment to quality, innovation and timely delivery, Techarsh stands for Trusted Performance
              worldwide.
            </p>
          </Reveal>
        </div>
      </section>

      <Stats />

      <section className="bg-background py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <Reveal className="relative aspect-[4/3] overflow-hidden lg:col-span-6">
            <Image src="/images/about-factory.png" alt="Techarsh production floor" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-6 lg:col-span-6">
            <Eyebrow>Why Techarsh</Eyebrow>
            <h2 className="text-3xl font-bold text-navy md:text-4xl">Global approach. Everyday discipline.</h2>
            <ul className="flex flex-col gap-3">
              {whyTecharsh.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-muted-foreground">
                  <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              Global supply demands more than manufacturing capability. It requires accurate documentation, clear
              identification, protective packing, inspection coordination, schedule visibility and responsive communication.
              Techarsh brings these requirements together to support export-oriented customers and project supply chains
              with confidence.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="vision" className="scroll-mt-20 bg-navy py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-px bg-navy-foreground/10 px-0 md:grid-cols-2">
          {[
            {
              label: 'Vision',
              text: 'To become a globally trusted manufacturing partner for transformer components, recognised for consistent performance, engineering capability, integrity and long-term value.',
            },
            {
              label: 'Mission',
              text: 'To manufacture dependable transformer components through disciplined processes, responsive engineering and a continuous commitment to quality, delivery and customer success.',
            },
          ].map((v, i) => (
            <Reveal key={v.label} delay={i * 0.1} className="flex flex-col gap-6 bg-navy p-10 md:p-16">
              <Eyebrow tone="light">{v.label}</Eyebrow>
              <p className="text-pretty font-heading text-2xl font-semibold leading-snug text-navy-foreground md:text-3xl">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-background py-24 md:py-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 lg:px-10">
          <SectionHeading eyebrow="Core Values" title="Principles behind every component we build." />
          <ul className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 3) * 0.06} className="flex flex-col gap-3 bg-background p-8 md:p-10">
                <h3 className="text-xl font-bold text-navy">{v.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="infrastructure" className="scroll-mt-20 bg-secondary py-24 md:py-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 lg:px-10">
          <SectionHeading
            eyebrow="Infrastructure & Sustainability"
            title="Manufacturing Strength. Responsible Operations."
            align="split"
            description="2 manufacturing units spanning 1 Lakh sq.ft, supporting ratings up to 400 kV class with 6,000 TON PA capacity."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="flex items-start gap-5 border border-border bg-background p-8">
              <Sun className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold text-navy">250 kW Rooftop Solar Installation</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Our 250 kW rooftop solar installation supports renewable energy use across our manufacturing operations.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="flex items-start gap-5 border border-border bg-background p-8">
              <Leaf className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold text-navy">Rainwater Harvesting & Efficiency</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Our rainwater harvesting system recharges underground water tables during monsoon season, alongside
                  ongoing improvements in material utilisation, preventive maintenance and quality yield.
                </p>
              </div>
            </Reveal>
          </div>
          <Gallery images={galleryImages} />
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-10">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Eyebrow>Leadership Message</Eyebrow>
            <h2 className="text-3xl font-bold text-navy md:text-4xl">Harsh Patel</h2>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Techarsh Private Limited</p>
          </div>
          <blockquote className="border-l-2 border-primary pl-6 text-lg leading-relaxed text-navy md:text-xl lg:col-span-8">
            &ldquo;At Techarsh, dependable performance is created through everyday discipline—how we review a drawing, select
            material, control a process, inspect a component, communicate with a customer and honour a delivery commitment.
            We will continue to invest in technology, people and systems so that every customer can consider Techarsh a
            reliable extension of its own manufacturing team.&rdquo;
          </blockquote>
        </div>
      </section>

      <CtaSection image="/images/about-factory.png" />
    </>
  )
}
