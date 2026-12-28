import Image from 'next/image'
import { BadgeCheck, Handshake, Ruler, Settings2, Truck, Wrench } from 'lucide-react'
import { coreProducts, springProducts } from '@/lib/products'
import { clients, galleryImages, industries, qualityChecks } from '@/lib/content'
import { ButtonLink } from '@/components/site/button-link'
import { Gallery } from '@/components/site/gallery'
import { IndustryCard } from '@/components/site/industry-card'
import { ProcessTimeline } from '@/components/site/process-timeline'
import { ProductCard } from '@/components/site/product-card'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'

export function ProductsSection() {
  return (
    <section className="bg-secondary py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 lg:px-10">
        <div className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Our Products"
            title="Precision Components. Reliable Performance."
            description="Transformer Radiators, Corrugated Tanks, Copper Jumpers and precision industrial springs engineered in-house."
            align="split"
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreProducts.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </ul>
        </div>
        <div id="springs" className="flex scroll-mt-24 flex-col gap-8 border-t border-border pt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">All Springs</p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
                Industrial & Precision Springs
              </h3>
            </div>
            <ButtonLink href="/products#springs" variant="text">
              View all springs
            </ButtonLink>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {springProducts.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 5) * 0.05}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function ManufacturingSection() {
  return (
    <section className="bg-navy py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 lg:px-10">
        <SectionHeading
          tone="light"
          eyebrow="Manufacturing"
          title="From Raw Material to Precision Manufacturing."
          description="Every radiator follows a controlled sequence from incoming steel to packed, inspected product."
          align="split"
        />
        <ProcessTimeline />
        <div>
          <ButtonLink href="/manufacturing" variant="outlineLight">
            Our Manufacturing Capabilities
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

export function QualitySection() {
  return (
    <section className="bg-secondary py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <div className="flex min-w-0 flex-col gap-10 lg:col-span-5">
          <SectionHeading
            eyebrow="Quality Assurance"
            title="Quality Is Built Into Every Process."
            description="From manufacturing to final inspection, our quality-focused approach supports product consistency, reliability and customer confidence."
          />
          <Reveal className="grid grid-cols-2 gap-3">
            <div className="relative aspect-square overflow-hidden">
              <Image src="/images/process-inspection.png" alt="Inspector measuring a radiator panel" fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden">
              <Image src="/images/quality-pressure.png" alt="Pressure gauge during radiator testing" fill sizes="25vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
        <div className="flex min-w-0 flex-col gap-10 lg:col-span-7">
          <ol className="flex flex-col border-t border-navy/15">
            {qualityChecks.map((q, i) => (
              <Reveal as="li" key={q.name} delay={i * 0.06} className="group grid grid-cols-[2.5rem_1fr] gap-3 border-b border-navy/15 py-6 md:grid-cols-[4rem_1fr_1fr] md:items-baseline md:gap-4">
                <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="min-w-0 text-xl font-bold text-navy transition-colors group-hover:text-primary">{q.name}</h3>
                <p className="col-start-2 min-w-0 text-sm leading-relaxed text-muted-foreground md:col-start-3">{q.description}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="flex flex-col gap-4 border border-navy/15 bg-background p-8">
            <div className="flex items-center gap-3">
              <BadgeCheck className="size-5 text-primary" aria-hidden />
              <h3 className="text-lg font-bold text-navy">ISO 9001:2015 Certified</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Techarsh Private Limited is an ISO 9001:2015 certified company. All radiators conform to IEEMA 9:1990 and
              DIN 42559 standards, with internal varnish treatment to IS 10026 and external shot blasting to SA 2-1/2.
            </p>
            <div>
              <ButtonLink href="/quality" variant="text">
                View quality & technical data
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function IndustriesSection() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 lg:px-10">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Supporting the Infrastructure That Powers Tomorrow."
          description="We manufacture transformer radiators for the transformers at the heart of these sectors."
          align="split"
        />
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.slug} delay={(i % 3) * 0.08}>
              <IndustryCard {...ind} className="lg:min-h-96" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function InfrastructureSection() {
  return (
    <section className="bg-secondary py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 lg:px-10">
        <SectionHeading
          eyebrow="Infrastructure"
          title="Manufacturing Strength. Engineering Precision."
          description="A look inside our facility — from the shop floor to the dispatch bay."
          align="split"
        />
        <Gallery images={galleryImages} />
        <div>
          <ButtonLink href="/manufacturing#facility" variant="navy">
            Explore Our Facilities
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

const reasons = [
  { icon: Wrench, title: 'Nearly Two Decades of Experience', text: 'Focused manufacturing of transformer radiators, corrugated tanks and components since 2007.' },
  { icon: Ruler, title: 'Built to Approved Drawings', text: 'Custom manufacturing to customer drawings and IEEMA 9:1990 / DIN 42559 standards.' },
  { icon: BadgeCheck, title: 'Stage-Wise Quality Control', text: 'Controlled material, dimensions, welding, SA 2-1/2 coating and 2 kg/cm² underwater air testing.' },
  { icon: Settings2, title: 'Integrated In-House Setup', text: 'Press forming, corrugation, laser cutting, CNC bending, welding and painting under one roof.' },
  { icon: Handshake, title: 'Responsive Coordination', text: 'Direct engineering support from enquiry and development through inspection and dispatch.' },
  { icon: Truck, title: 'Reliable Global Delivery', text: 'Export-grade packing, accurate documentation and dependable schedule execution.' },
]

export function WhySection() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 lg:px-10">
        <SectionHeading eyebrow="Why Techarsh" title="Built on Precision. Driven by Trust." />
        <ul className="grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={(i % 3) * 0.06} className="group flex flex-col gap-5 border-r border-b border-border p-8 transition-colors hover:bg-secondary md:p-10">
              <r.icon className="size-6 text-primary" strokeWidth={1.5} aria-hidden />
              <h3 className="text-lg font-bold text-navy">{r.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{r.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ClienteleSection() {
  return (
    <section className="overflow-hidden border-t border-border bg-secondary/40 py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:px-10">
        <SectionHeading
          eyebrow="Esteemed Clients"
          title="Trusted by Leading Power & Transformer Companies."
          description="Supplying transformer radiators, corrugated tanks and components to industry leaders across India and global export markets."
        />
      </div>

      {/* Smooth infinite marquee on desktop/motion, pauses on hover */}
      <div className="group/marquee relative mt-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f8fafc] to-transparent sm:w-28"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f8fafc] to-transparent sm:w-28"
        />
        <div className="animate-marquee flex w-max gap-5 px-2.5">
          {[...clients, ...clients].map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              aria-hidden={idx >= clients.length}
              className="group flex w-56 shrink-0 flex-col items-center justify-between gap-4 border border-border bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-navy/10"
            >
              <div className="flex h-16 w-full items-center justify-center">
                <img
                  src={client.logo}
                  alt={idx < clients.length ? client.name : ''}
                  loading="lazy"
                  className="max-h-14 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground transition-colors group-hover:text-navy">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
