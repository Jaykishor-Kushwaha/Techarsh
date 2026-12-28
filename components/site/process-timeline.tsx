'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { processStages } from '@/lib/content'
import { Reveal } from './reveal'

export function ProcessTimeline() {
  const reduce = useReducedMotion()
  return (
    <ol className="relative grid gap-10 border-l border-navy-foreground/15 pl-8 md:grid-cols-3 md:gap-x-6 md:gap-y-14 md:border-l-0 md:pl-0 lg:grid-cols-6">
      {processStages.map((stage, i) => (
        <Reveal as="li" key={stage.name} delay={i * 0.08} className="group relative flex flex-col gap-5">
          <span
            aria-hidden
            className="absolute top-1.5 -left-[37px] size-2.5 bg-brand-accent md:hidden"
          />
          <div className="hidden items-center gap-3 md:flex">
            <span aria-hidden className="relative flex size-3 shrink-0 items-center justify-center">
              <span className="absolute size-3 rounded-full bg-brand-accent/35 transition-transform duration-500 group-hover:scale-150" />
              <span className="relative size-2 rounded-full bg-brand-accent" />
            </span>
            <motion.span
              aria-hidden
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: i * 0.08 + 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="h-px flex-1 origin-left bg-navy-foreground/25"
            />
          </div>
          <p className="font-mono text-sm font-semibold text-brand-accent">{String(i + 1).padStart(2, '0')}</p>
          <div className="relative aspect-[4/5] overflow-hidden border border-navy-foreground/10 bg-navy-foreground/5 transition-colors duration-300 group-hover:border-brand-accent/50">
            <Image
              src={stage.image || '/placeholder.svg'}
              alt={stage.name}
              fill
              sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 90vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          <h3 className="text-lg font-bold leading-snug text-navy-foreground transition-colors group-hover:text-brand-accent">{stage.name}</h3>
          <p className="text-sm leading-relaxed text-navy-foreground/65">{stage.description}</p>
        </Reveal>
      ))}
    </ol>
  )
}
