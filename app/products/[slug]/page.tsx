import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Check, Download, FileText } from 'lucide-react'
import { getProduct, products } from '@/lib/products'
import { siteUrl } from '@/lib/site'
import { ButtonLink } from '@/components/site/button-link'
import { InquiryForm } from '@/components/site/inquiry-form'
import { PageHero } from '@/components/site/page-hero'
import { ProductCard } from '@/components/site/product-card'
import { Reveal } from '@/components/site/reveal'
import { Eyebrow } from '@/components/site/section-heading'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  return {
    title: `${product.name} Manufacturer`,
    description: `${product.short} Manufactured by Techarsh Private Limited, India.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { images: [{ url: product.image, alt: product.name }] },
  }
}

function Block({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-8 border-t border-border py-14 lg:grid-cols-12 lg:gap-16">
      <div className="flex flex-col gap-4 lg:col-span-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-2xl font-bold text-navy md:text-3xl">{title}</h2>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </Reveal>
  )
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-foreground">
          <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  )
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.overview,
    image: `${siteUrl}${product.image}`,
    brand: { '@type': 'Brand', name: 'Techarsh' },
    manufacturer: { '@type': 'Organization', name: 'Techarsh Private Limited' },
  }

  return (
    <>
      <PageHero
        eyebrow={`Product — ${product.code}`}
        title={product.name}
        description={product.short}
        image={product.image}
        crumbs={[{ label: 'Products', href: '/products' }, { label: product.name }]}
      />

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <Eyebrow>Overview</Eyebrow>
              <p className="text-pretty text-2xl leading-relaxed text-navy md:text-3xl md:leading-snug">{product.overview}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="#rfq">Request a Quote</ButtonLink>
                <ButtonLink href={product.brochure} variant="outline" download arrow={false}>
                  <Download className="size-4" aria-hidden />
                  Technical Brochure
                </ButtonLink>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-secondary lg:col-span-5">
              <Image src={product.image || '/placeholder.svg'} alt={product.name} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </Reveal>

          <Block eyebrow="Applications" title="Where it is used">
            <CheckList items={product.applications} />
          </Block>

          <Block eyebrow="Features" title="Product features">
            <CheckList items={product.features} />
          </Block>

          <Block eyebrow="Specifications" title="Technical specifications">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">{product.name} technical specifications</caption>
                <thead>
                  <tr className="border-b-2 border-navy">
                    <th scope="col" className="py-3 pr-6 text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                      Parameter
                    </th>
                    <th scope="col" className="py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {product.specs.map((s) => (
                    <tr key={s.label} className="border-b border-border">
                      <th scope="row" className="py-4 pr-6 font-medium text-navy">
                        {s.label}
                      </th>
                      <td className="py-4 font-mono text-muted-foreground">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-xs text-muted-foreground">
                The above ranges represent typical capability; final manufacturability is confirmed after reviewing the approved drawing, material specification, tolerances, coating system and testing requirements.
              </p>
            </div>
          </Block>

          <Block eyebrow="Materials" title="Material information">
            <CheckList items={product.materials} />
          </Block>

          <Block eyebrow="Configurations" title="Available configurations">
            <ul className="flex flex-wrap gap-2">
              {product.configurations.map((c) => (
                <li key={c} className="border border-border bg-secondary px-4 py-2 text-sm font-medium text-navy">
                  {c}
                </li>
              ))}
            </ul>
          </Block>

          <Block eyebrow="Manufacturing" title="Manufacturing capabilities">
            {product.category === 'springs' ? (
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                Produced on advanced CNC spring forming machines with controlled coiling, heat treatment, end grinding
                and protective surface finishing to approved customer drawings.
              </p>
            ) : product.slug === 'copper-jumpers' ? (
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                Manufactured in-house with controlled cutting, drilling, punching, slotting, CNC bending, deburring and
                surface treatment to approved customer drawings.
              </p>
            ) : (
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                Produced through our in-house sequence of material preparation, press forming, welding, surface treatment and
                inspection. See the full process on our{' '}
                <a href="/manufacturing" className="font-medium text-primary underline-offset-2 hover:underline">
                  manufacturing page
                </a>
                .
              </p>
            )}
          </Block>

          <Block eyebrow="Quality" title="Quality and testing">
            <CheckList
              items={
                product.category === 'springs'
                  ? [
                      'Drawing & material grade verification',
                      'Wire diameter, OD & free-length inspection',
                      'Coil pitch, end profile & leg-angle checks',
                      'Load-deflection & torque testing as specified',
                      'Surface finish & corrosion-resistance check',
                      'Batch identification & protective packing',
                    ]
                  : product.slug === 'copper-jumpers'
                    ? [
                        'Drawing, revision & copper grade verification',
                        'Length, profile & hole-pattern inspection',
                        'Controlled bend-geometry check for assembly fit',
                        'Deburring & edge-finish inspection',
                        'Surface condition & treatment verification',
                        'Part identification & kit-wise packing',
                      ]
                    : [
                        'Dimensional inspection against approved drawing',
                        'Visual weld & workmanship inspection',
                        'Air pressure test at 2 kg/cm² under water for 30 min',
                        'Surface-profile (SA 2-1/2) & DFT checks',
                        'Adhesion / pull-off & dust-contamination tests',
                        'Final marking, quantity & packing verification',
                      ]
              }
            />
          </Block>

          {product.gallery.length > 1 && (
            <Block eyebrow="Gallery" title="Product gallery">
              <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {product.gallery.map((src, i) => (
                  <li key={src + i} className={i === 0 ? 'col-span-2 md:row-span-2' : ''}>
                    <div className="group relative aspect-square h-full overflow-hidden bg-secondary">
                      <Image src={src || '/placeholder.svg'} alt={`${product.name} — image ${i + 1}`} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          <Block eyebrow="Downloads" title="Technical brochure">
            <a
              href={product.brochure}
              download
              className="group flex items-center gap-5 border border-border p-6 transition-colors hover:border-navy"
            >
              <FileText className="size-8 text-primary" strokeWidth={1.5} aria-hidden />
              <span className="flex flex-1 flex-col">
                <span className="font-heading text-lg font-bold text-navy">{product.name} — Brochure</span>
                <span className="text-sm text-muted-foreground">PDF</span>
              </span>
              <Download className="size-5 text-navy transition-transform group-hover:translate-y-0.5" aria-hidden />
            </a>
          </Block>
        </div>
      </section>

      <section id="rfq" className="scroll-mt-20 bg-secondary py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Eyebrow>Request a Quote</Eyebrow>
            <h2 className="text-balance text-3xl font-bold leading-tight text-navy md:text-4xl">
              Send us your {product.name.toLowerCase()} requirement.
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Share your drawings and specifications. Our engineering team reviews every enquiry before quoting.
            </p>
          </div>
          <div className="border border-border bg-background p-6 md:p-10 lg:col-span-8">
            <InquiryForm
              kind="quote"
              defaultProduct={product.slug}
              defaultCategory={product.category}
            />
          </div>
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:px-10">
          <h2 className="text-2xl font-bold text-navy md:text-3xl">Related products</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
