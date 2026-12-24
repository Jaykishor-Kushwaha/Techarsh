import Link from 'next/link'
import { useId } from 'react'
import { cn } from '@/lib/utils'

const leftFins = [4, 10.5, 17]
const rightFins = [39, 45.5, 52]

// Crisp vector version of the official Techarsh "H" radiator mark.
export function LogoMark({ className, light = false }: { className?: string; light?: boolean }) {
  const id = useId().replace(/:/g, '')
  const left = '0,0 24,14.5 24,37.5 0,52'
  const right = '60,0 36,14.5 36,37.5 60,52'
  return (
    <svg viewBox="0 0 60 52" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="52" x2="60" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={light ? '#5da8eb' : '#0b3b7d'} />
          <stop offset="0.52" stopColor={light ? '#43b3b8' : '#14677c'} />
          <stop offset="1" stopColor={light ? '#78c23a' : '#5da527'} />
        </linearGradient>
        <clipPath id={`${id}-l`}>
          <polygon points={left} />
        </clipPath>
        <clipPath id={`${id}-r`}>
          <polygon points={right} />
        </clipPath>
      </defs>
      <g fill={`url(#${id}-g)`} stroke={`url(#${id}-g)`}>
        <g clipPath={`url(#${id}-l)`} stroke="none">
          {leftFins.map((x) => (
            <rect key={x} x={x} y="0" width="3.6" height="52" />
          ))}
        </g>
        <g clipPath={`url(#${id}-r)`} stroke="none">
          {rightFins.map((x) => (
            <rect key={x} x={x} y="0" width="3.6" height="52" />
          ))}
        </g>
        <polyline points="1.2,1.2 23.5,14.5 23.5,37.5 1.2,50.8" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="58.8,1.2 36.5,14.5 36.5,37.5 58.8,50.8" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="22.5" y="21.5" width="15" height="3" stroke="none" />
        <rect x="22.5" y="27.5" width="15" height="3" stroke="none" />
      </g>
    </svg>
  )
}

export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const light = tone === 'light'
  return (
    <Link href="/" aria-label="Techarsh — Trusted Performance, home" className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark light={light} className="h-10 w-auto shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'bg-gradient-to-r bg-clip-text font-heading text-[22px] font-extrabold tracking-[0.04em] text-transparent',
            light
              ? 'from-[#8fc4ff] via-[#5dd1c8] to-[#87d646]'
              : 'from-[#0b3b7d] via-[#14677c] to-[#5da527]',
          )}
        >
          TECHARSH
        </span>
        <span
          className={cn(
            'mt-1 whitespace-nowrap text-[8.5px] font-bold uppercase tracking-[0.16em]',
            light ? 'text-navy-foreground/80' : 'text-[#0b3b7d]',
          )}
        >
          Trusted Performance
        </span>
      </span>
    </Link>
  )
}
