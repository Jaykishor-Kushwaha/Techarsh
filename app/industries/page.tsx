import type { Metadata } from 'next'
import Image from 'next/image'
import { industries } from '@/lib/content'
import { ButtonLink } from '@/components/site/button-link'
import { CtaSection } from '@/components/site/cta-section'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { Eyebrow } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'Industries We Serve',
  description: 'Transformer radiators for solar power, power generation, transformer OEMs, transmission & distribution and renewable energy.',
  alternates: { canonical: '/industries' },
}

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Supporting the Infrastructure That Powers Tomorrow."
        description="We are a transformer radiator manufacturing partner to the sectors building and running the grid."
        image="/images/industry-solar.png"
        crumbs={[{ label: 'Industries' }]}
      />
      <section className="bg-background py-12 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col px-6 lg:px-10">
          {industries.map((ind, i) => (
            <Reveal key={ind.slug} className="grid items-center gap-10 border-b border-border py-14 last:border-b-0 lg:grid-cols-2 lg:gap-20">
              <div className={`relative aspect-[16/10] overflow-hidden bg-secondary ${i % 2 ? 'lg:order-2' : ''}`}>
                <Image src={ind.image || '/placeholder.svg'} alt={ind.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div id={ind.slug} className="flex scroll-mt-24 flex-col gap-5">
                <Eyebrow>{String(i + 1).padStart(2, '0')}</Eyebrow>
                <h2 className="text-balance text-3xl font-bold text-navy md:text-4xl">{ind.name}</h2>
                <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">{ind.description}</p>
                <div>
                  <ButtonLink href="/contact#quote" variant="text">Discuss a project</ButtonLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaSection image="/images/industry-transmission.png" />
    </>
  )
}
