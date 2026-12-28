import Image from 'next/image'
import { Factory } from 'lucide-react'
import { ButtonLink } from '@/components/site/button-link'
import { Reveal } from '@/components/site/reveal'
import { Eyebrow } from '@/components/site/section-heading'

export function Intro() {
  return (
    <section id="about" className="scroll-mt-20 bg-background py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
            <Image
              src="/images/about-factory.png"
              alt="Techarsh radiator manufacturing floor"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <Reveal delay={0.18} className="absolute -bottom-8 right-0 flex max-w-xs items-start gap-4 bg-navy p-6 text-navy-foreground shadow-2xl shadow-navy/25 md:-right-8">
            <Factory className="mt-0.5 size-6 shrink-0 text-brand-accent" aria-hidden />
            <div className="flex flex-col gap-1">
              <p className="font-heading text-base font-bold">In-house manufacturing</p>
              <p className="text-sm leading-relaxed text-navy-foreground/70">Forming, welding, finishing and inspection under one roof.</p>
            </div>
          </Reveal>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-7 lg:col-span-6">
          <Eyebrow>About Techarsh — Since 2007</Eyebrow>
          <h2 className="text-balance text-4xl font-bold leading-[1.08] text-navy md:text-5xl">
            Trusted Performance. Engineered in Vadodara.
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Techarsh Private Limited, based in Vadodara, Gujarat, is an ISO 9001:2015 certified global manufacturer of
            high-performance transformer radiators, corrugated tanks, copper jumpers and precision-engineered transformer
            components since 2007. With advanced manufacturing capabilities, skilled engineering teams and controlled
            in-house processes across two units, every Techarsh product is built for efficient thermal performance,
            dimensional accuracy and long service life up to 400 kV class.
          </p>
          <div>
            <ButtonLink href="/about" variant="navy">
              Discover Our Company
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
