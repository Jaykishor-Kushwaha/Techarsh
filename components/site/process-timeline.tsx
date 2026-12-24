import Image from 'next/image'
import { processStages } from '@/lib/content'
import { Reveal } from './reveal'

export function ProcessTimeline() {
  return (
    <ol className="relative grid gap-10 border-l border-navy-foreground/15 pl-8 md:grid-cols-3 md:gap-x-6 md:gap-y-14 md:border-l-0 md:pl-0 lg:grid-cols-6">
      {processStages.map((stage, i) => (
        <Reveal as="li" key={stage.name} delay={i * 0.08} className="relative flex flex-col gap-5">
          <span
            aria-hidden
            className="absolute top-1.5 -left-[37px] size-2.5 bg-brand-accent md:hidden"
          />
          <div className="hidden items-center gap-3 md:flex">
            <span aria-hidden className="size-2.5 shrink-0 bg-brand-accent" />
            <span aria-hidden className="h-px flex-1 bg-navy-foreground/20" />
          </div>
          <p className="font-mono text-sm font-semibold text-brand-accent">{String(i + 1).padStart(2, '0')}</p>
          <div className="relative aspect-[4/5] overflow-hidden bg-navy-foreground/5">
            <Image
              src={stage.image || '/placeholder.svg'}
              alt={stage.name}
              fill
              sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 90vw"
              className="object-cover"
            />
          </div>
          <h3 className="text-lg font-bold leading-snug text-navy-foreground">{stage.name}</h3>
          <p className="text-sm leading-relaxed text-navy-foreground/65">{stage.description}</p>
        </Reveal>
      ))}
    </ol>
  )
}
