import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ tone: _tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Techarsh — Trusted Performance, home"
      className={cn('inline-flex items-center', className)}
    >
      <img
        src="/images/techarsh-logo.png"
        alt="TECHARSH — Trusted Performance"
        width={275}
        height={74}
        className="h-10 w-auto object-contain md:h-11"
      />
    </Link>
  )
}
