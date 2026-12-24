import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

export function Eyebrow({ children, tone = 'dark' }: { children: React.ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]',
        tone === 'light' ? 'text-brand-accent' : 'text-primary',
      )}
    >
      <span aria-hidden className="h-px w-8 bg-current" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'dark',
  align = 'left',
  className,
  as: Heading = 'h2',
}: {
  eyebrow?: string
  title: string
  description?: string
  tone?: 'dark' | 'light'
  align?: 'left' | 'split'
  className?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-6',
        align === 'split' && 'lg:flex-row lg:items-end lg:justify-between lg:gap-16',
        className,
      )}
    >
      <div className="flex max-w-3xl flex-col gap-5">
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <Heading
          className={cn(
            'text-balance text-3xl font-bold leading-[1.1] md:text-5xl',
            tone === 'light' ? 'text-navy-foreground' : 'text-navy',
          )}
        >
          {title}
        </Heading>
      </div>
      {description && (
        <p
          className={cn(
            'max-w-md text-pretty text-base leading-relaxed',
            tone === 'light' ? 'text-navy-foreground/70' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
