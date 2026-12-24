import type { Metadata } from 'next'
import { Download, FileText } from 'lucide-react'
import { documents } from '@/lib/content'
import { CtaSection } from '@/components/site/cta-section'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'

export const metadata: Metadata = {
  title: 'Resources & Downloads',
  description: 'Download Techarsh product catalogues, company profile and transformer radiator technical brochures.',
  alternates: { canonical: '/resources' },
}

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Catalogues, brochures and documentation."
        description="Technical information to support your specification and procurement process."
        image="/images/product-panel-radiator.png"
        crumbs={[{ label: 'Resources' }]}
      />
      <section className="bg-background py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 lg:px-10">
          <ul className="flex flex-col border-t border-navy">
            {documents.map((d, i) => (
              <Reveal as="li" key={d.file + d.title} delay={i * 0.04}>
                <a
                  href={d.file}
                  download
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-border py-7 transition-colors hover:bg-secondary md:grid-cols-[auto_1fr_12rem_auto] md:px-4"
                >
                  <FileText className="size-6 text-primary" strokeWidth={1.5} aria-hidden />
                  <span className="font-heading text-lg font-bold text-navy md:text-xl">{d.title}</span>
                  <span className="hidden text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground md:block">{d.category} · PDF</span>
                  <Download className="size-5 text-navy transition-transform group-hover:translate-y-0.5" aria-hidden />
                  <span className="sr-only">Download</span>
                </a>
              </Reveal>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            Need product-specific drawings, QAPs or technical datasheets?{' '}
            <a href="/contact#quote" className="font-medium text-primary underline-offset-2 hover:underline">
              Contact our engineering team
            </a>
            .
          </p>
        </div>
      </section>
      <CtaSection />
    </>
  )
}
