'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { Reveal } from './reveal'

const stats = [
  { target: 2007, format: (v: number) => String(Math.round(v)), fallback: '2007', unit: 'Est.', label: 'Manufacturing experience in Vadodara' },
  { target: 6000, format: (v: number) => Math.round(v).toLocaleString('en-US'), fallback: '6,000', unit: 'TON PA', label: 'Annual production capacity' },
  { target: 2, format: (v: number) => String(Math.round(v)), fallback: '2', unit: 'Units', label: 'Factories in India' },
  { target: 1, format: (v: number) => `${Math.round(v)} Lakh`, fallback: '1 Lakh', unit: 'Sq.Ft', label: 'Total factory area' },
]

function AnimatedStat({ target, format, fallback }: { target: number; format: (v: number) => string; fallback: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(fallback)

  useEffect(() => {
    if (!inView || reduce) return
    const start = target >= 2000 && target <= 2030 ? 1995 : 0
    const controls = animate(start, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(format(latest)),
    })
    return () => controls.stop()
  }, [inView, reduce, target, format])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  )
}

export function Stats() {
  return (
    <section aria-label="Company figures" className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className="group relative flex flex-col gap-3 border-border px-6 py-12 transition-colors duration-300 hover:bg-secondary/60 odd:border-r lg:border-r lg:px-10 lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
            />
            <p className="flex flex-wrap items-baseline gap-2 font-heading text-navy">
              <span className="text-4xl font-bold md:text-5xl xl:text-6xl">
                <AnimatedStat target={s.target} format={s.format} fallback={s.fallback} />
              </span>
              <span className="text-sm font-semibold uppercase tracking-widest text-primary">{s.unit}</span>
            </p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
