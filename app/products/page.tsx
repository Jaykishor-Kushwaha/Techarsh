import type { Metadata } from 'next'
import { coreProducts, springProducts } from '@/lib/products'
import { CtaSection } from '@/components/site/cta-section'
import { PageHero } from '@/components/site/page-hero'
import { ProductCard } from '@/components/site/product-card'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'Products — Radiators, Corrugated Tanks, Copper Jumpers & Springs',
  description:
    'Transformer Radiators, Corrugated Tanks, Copper Jumpers and All Springs (Automobile, Coil, Compression, Spiral & Torsion) manufactured by Techarsh Private Limited.',
  alternates: { canonical: '/products' },
}

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Engineered transformer components & industrial springs."
        description="Transformer Radiators, Corrugated Tanks, Copper Jumpers and precision CNC springs manufactured to approved drawings."
        image="/images/product-transformer-radiator.png"
        crumbs={[{ label: 'Products' }]}
      />
      <section className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:px-10">
          <SectionHeading
            eyebrow="Transformer Components"
            title="Core Products"
            description="High-performance cooling and conductive assemblies built in-house at our Vadodara facilities."
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreProducts.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section id="springs" className="scroll-mt-20 border-t border-border bg-background py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 lg:px-10">
          <SectionHeading
            eyebrow="All Springs"
            title="Precision Industrial Springs"
            description="Automobile, Coil, Compression, Spiral and Torsion springs manufactured for demanding industrial applications."
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {springProducts.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <CtaSection />
    </>
  )
}
