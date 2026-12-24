'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { ButtonLink } from '@/components/site/button-link'

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-navy">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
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
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/20" />

      <div className="mx-auto w-full max-w-7xl px-6 pt-40 pb-20 lg:px-10 lg:pb-28">
        <motion.p {...fade(0.1)} className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-brand-accent">
          <span aria-hidden className="h-px w-10 bg-current" />
          Transformer Radiator Manufacturer
        </motion.p>
        <h1 className="max-w-5xl font-heading text-5xl font-extrabold leading-[0.98] text-navy-foreground sm:text-6xl lg:text-8xl">
          <motion.span {...fade(0.2)} className="block">
            Engineering Reliability.
          </motion.span>
          <motion.span {...fade(0.35)} className="block text-navy-foreground/55">
            Powering the Future.
          </motion.span>
        </h1>
        <motion.p {...fade(0.5)} className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-navy-foreground/80">
          Precision-engineered transformer radiator solutions designed for dependable performance across global power
          infrastructure.
        </motion.p>
        <motion.div {...fade(0.65)} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/products">Explore Our Products</ButtonLink>
          <ButtonLink href="/contact#quote" variant="outlineLight">
            Request a Quote
          </ButtonLink>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute right-6 bottom-8 hidden flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-navy-foreground/60 hover:text-navy-foreground md:flex lg:right-10"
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
