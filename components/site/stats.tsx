import { Reveal } from './reveal'

const stats = [
  { value: '2007', unit: 'Est.', label: 'Manufacturing experience in Vadodara' },
  { value: '6,000', unit: 'TON PA', label: 'Annual production capacity' },
  { value: '2', unit: 'Units', label: 'Factories in India' },
  { value: '1 Lakh', unit: 'Sq.Ft', label: 'Total factory area' },
]

export function Stats() {
  return (
    <section aria-label="Company figures" className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className="flex flex-col gap-3 border-border px-6 py-12 odd:border-r lg:border-r lg:px-10 lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
          >
            <p className="flex flex-wrap items-baseline gap-2 font-heading text-navy">
              <span className="text-4xl font-bold md:text-5xl xl:text-6xl">{s.value}</span>
              <span className="text-sm font-semibold uppercase tracking-widest text-primary">{s.unit}</span>
            </p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
