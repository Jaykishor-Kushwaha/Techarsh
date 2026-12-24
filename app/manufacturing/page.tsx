import type { Metadata } from 'next'
import Image from 'next/image'
import { galleryImages } from '@/lib/content'
import { CtaSection } from '@/components/site/cta-section'
import { Gallery } from '@/components/site/gallery'
import { PageHero } from '@/components/site/page-hero'
import { ProcessTimeline } from '@/components/site/process-timeline'
import { Reveal } from '@/components/site/reveal'
import { Eyebrow, SectionHeading } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'Manufacturing Capabilities',
  description: 'In-house forming, welding, surface treatment and inspection for custom transformer radiators.',
  alternates: { canonical: '/manufacturing' },
}

const capabilities = [
  { title: 'Drawing & Material Prep', text: 'Cutting and preparation of steel sheet and pipe to approved customer drawings and BOMs.' },
  { title: 'Press Forming & Corrugation', text: '24-flute radiator panel forming and corrugated fin production with repeatable geometry.' },
  { title: 'Laser Cutting & CNC Bending', text: 'High-end laser cutting and CNC bending for corrugated tanks, headers, frames and copper jumpers.' },
  { title: 'Welding & Fabrication', text: 'Automated seam welding, header welding and structural fabrication under one roof.' },
  { title: 'Shot Blasting & Coating', text: 'Internal IS 10026 varnish flush, external SA 2-1/2 shot blasting and PS-3/4/5/8 or C3–CX painting.' },
  { title: 'Testing & Export Packing', text: '2 kg/cm² underwater air pressure testing (30 min), DFT/adhesion checks and export-grade packing.' },
]

const machinery = [
  { name: 'Transformer radiator width', spec: '300 mm and 520 mm (1.00 mm & 1.20 mm sheet)' },
  { name: 'Radiator flute design & C/C', spec: '24-flute, 600–4,000 mm C/C, up to 40 fins' },
  { name: 'Standard fin pitches', spec: '40, 45, 50, 60, 65 & 75 mm (customised if needed)' },
  { name: 'Corrugated panel width & sheet', spec: '500–1,600 mm width, 1.0–1.5 mm thickness' },
  { name: 'Corrugated fin height & length', spec: '50–400 mm height, 1–99 fins, up to 3,000 mm length' },
  { name: 'Facility & capacity', spec: '2 Units · 1 Lakh sq.ft · 6,000 TON PA · up to 400 kV class' },
]

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing"
        title="From Raw Material to Precision Manufacturing."
        description="Controlled, in-house production of transformer radiators — built to your drawing."
        image="/images/process-welding.png"
        crumbs={[{ label: 'Manufacturing' }]}
      />

      <section id="capabilities" className="scroll-mt-20 bg-background py-24 md:py-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 lg:px-10">
          <SectionHeading eyebrow="Production Capabilities" title="Every stage, under one roof." description="Keeping each operation in-house gives us control over quality, lead time and customisation." align="split" />
          <ul className="grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <Reveal as="li" key={c.title} delay={(i % 3) * 0.06} className="flex flex-col gap-3 border-r border-b border-border p-8">
                <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-lg font-bold text-navy">{c.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="process" className="scroll-mt-20 bg-navy py-24 md:py-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 lg:px-10">
          <SectionHeading tone="light" eyebrow="Production Process" title="Six controlled stages." />
          <ProcessTimeline />
        </div>
      </section>

      <section className="bg-background py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Eyebrow>Machinery</Eyebrow>
            <h2 className="text-3xl font-bold text-navy md:text-4xl">Equipment on the shop floor</h2>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src="/images/process-forming.png" alt="Press forming machinery" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Machinery list</caption>
              <thead>
                <tr className="border-b-2 border-navy">
                  <th scope="col" className="py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy">Equipment</th>
                  <th scope="col" className="py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy">Specification</th>
                </tr>
              </thead>
              <tbody>
                {machinery.map((m) => (
                  <tr key={m.name} className="border-b border-border">
                    <th scope="row" className="py-5 pr-6 font-medium text-navy">{m.name}</th>
                    <td className="py-5 font-mono text-muted-foreground">{m.spec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <Reveal className="flex flex-col gap-6">
            <Eyebrow>Custom Manufacturing</Eyebrow>
            <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">Your drawing. Our process.</h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Panel width, centre distance, number of fins, header connections, flange drilling and surface finish can all be
              configured to suit your transformer design.
            </p>
            <p>Send your drawing with your enquiry and our engineering team will review feasibility before quoting.</p>
          </Reveal>
        </div>
      </section>

      <section id="facility" className="scroll-mt-20 bg-background py-24 md:py-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 lg:px-10">
          <SectionHeading eyebrow="Factory Gallery" title="Manufacturing Strength. Engineering Precision." />
          <Gallery images={galleryImages} />
        </div>
      </section>

      <CtaSection />
    </>
  )
}
