'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ButtonLink } from '@/components/site/button-link'

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] as const },
  })

  const maskSlide = (delay: number) => ({
    initial: reduce ? false : { y: '105%', opacity: 0 },
    animate: { y: '0%', opacity: 1 },
    transition: { duration: 0.95, delay, ease: [0.16, 1, 0.3, 1] as const },
  })

  return (
    <section ref={ref} className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-end overflow-hidden bg-navy">
      <motion.div
        style={reduce ? undefined : { y: bgY }}
        className="absolute inset-0 -z-20"
        initial={reduce ? false : { scale: 1.09 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src="/images/hero-radiators.png"
          alt="Power transformer fitted with steel cooling radiators at a substation"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/75 to-navy/25" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_75%,rgba(108,181,46,0.12),transparent_48%)]" />

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        className="mx-auto w-full max-w-7xl px-6 pt-40 pb-20 lg:px-10 lg:pb-28"
      >
        <motion.p {...fade(0.08)} className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-brand-accent">
          <motion.span
            aria-hidden
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-10 origin-left bg-current"
          />
          Transformer Radiator Manufacturer
        </motion.p>
        <h1 className="max-w-5xl font-heading text-5xl font-extrabold leading-[0.98] text-navy-foreground sm:text-6xl lg:text-8xl">
          <span className="block overflow-hidden pb-1">
            <motion.span {...maskSlide(0.18)} className="block">
              Engineering Reliability.
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span {...maskSlide(0.32)} className="block text-navy-foreground/60">
              Powering the Future.
            </motion.span>
          </span>
        </h1>
        <motion.p {...fade(0.48)} className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-navy-foreground/80">
          Precision-engineered transformer radiator solutions designed for dependable performance across global power
          infrastructure.
        </motion.p>
        <motion.div {...fade(0.62)} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/products">Explore Our Products</ButtonLink>
          <ButtonLink href="/contact#quote" variant="outlineLight">
            Request a Quote
          </ButtonLink>
        </motion.div>
      </motion.div>

      <a
        href="#about"
        className="absolute right-6 bottom-8 hidden flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-navy-foreground/60 transition-colors hover:text-navy-foreground md:flex lg:right-10"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span aria-hidden className="relative h-14 w-px overflow-hidden bg-navy-foreground/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-navy-foreground" />
        </span>
      </a>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  )
}
