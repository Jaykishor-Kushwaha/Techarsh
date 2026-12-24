import Image from 'next/image'
import { ButtonLink } from './button-link'
import { Reveal } from './reveal'

export function CtaSection({
  title = "Let's Build Reliable Power Infrastructure Together.",
  description = 'Have a transformer radiator requirement or a custom manufacturing project? Connect with our team to discuss your technical specifications.',
  image = '/images/process-welding.png',
}: {
  title?: string
  description?: string
  image?: string
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-28 md:py-40">
      <Image src={image || '/placeholder.svg'} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy/80" />
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center">
        <h2 className="text-balance text-4xl font-bold leading-[1.08] text-navy-foreground md:text-6xl">{title}</h2>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-navy-foreground/75">{description}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact#quote">Request a Quote</ButtonLink>
          <ButtonLink href="/contact" variant="outlineLight">
            Contact Our Team
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  )
}
