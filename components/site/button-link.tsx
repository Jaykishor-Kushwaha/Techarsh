import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-brand-accent',
  navy: 'bg-navy text-navy-foreground hover:bg-primary',
  light: 'bg-background text-navy hover:bg-secondary',
  outlineLight: 'border border-navy-foreground/40 text-navy-foreground hover:border-navy-foreground hover:bg-navy-foreground/10',
  outline: 'border border-navy/25 text-navy hover:border-navy hover:bg-secondary',
  text: 'px-0 text-primary hover:text-navy',
} as const

export type ButtonVariant = keyof typeof variants

export const buttonClass = (variant: ButtonVariant = 'primary', className?: string) =>
  cn(
    'group inline-flex max-w-full items-center justify-center gap-3 rounded-sm text-center text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:whitespace-nowrap sm:tracking-[0.16em]',
    variant !== 'text' && 'min-h-12 px-5 py-3 sm:px-6',
    variants[variant],
    className,
  )

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  arrow = true,
  className,
  download,
}: {
  href: string
  children: React.ReactNode
  variant?: ButtonVariant
  arrow?: boolean
  className?: string
  download?: boolean
}) {
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}
    </>
  )
  if (download) {
    return (
      <a href={href} download className={buttonClass(variant, className)}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {content}
    </Link>
  )
}
