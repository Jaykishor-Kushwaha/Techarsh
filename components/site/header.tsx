'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'
import { mainNav } from '@/lib/site'
import { cn } from '@/lib/utils'
import { Logo } from './logo'
import { buttonClass } from './button-link'

export function Header() {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const [openSub, setOpenSub] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(null)
    setOpenSub(null)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const solid = true
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md transition-shadow duration-300',
          (scrolled || open !== null) && 'shadow-sm shadow-navy/5',
        )}
      onMouseLeave={() => {
        setOpen(null)
        setOpenSub(null)
      }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
        <Logo tone={solid ? 'dark' : 'light'} />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li
                key={item.label}
                className={cn('relative', item.href === '/' && 'hidden 2xl:block')}
                onMouseEnter={() => setOpen(item.children ? item.label : null)}>
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'relative whitespace-nowrap py-7 pl-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors',
                      !item.children && 'pr-2.5',
                      solid ? 'text-navy hover:text-primary' : 'text-navy-foreground/90 hover:text-navy-foreground',
                      isActive(item.href) && 'after:absolute after:inset-x-2.5 after:bottom-5 after:h-0.5 after:bg-brand-accent',
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      aria-expanded={open === item.label}
                      aria-label={`Show ${item.label} menu`}
                      onClick={(e) => {
                        // Avoid immediately closing a menu that was just opened by mouse hover
                        if (e.detail > 0 && open === item.label) return
                        setOpen(open === item.label ? null : item.label)
                      }}
                      className={cn('py-7 pr-2.5 pl-0.5', solid ? 'text-navy' : 'text-navy-foreground/90')}
                    >
                      <ChevronDown
                        className={cn('size-3.5 transition-transform', open === item.label && 'rotate-180')}
                        aria-hidden
                      />
                    </button>
                  )}
                </div>
                <AnimatePresence>
                  {item.children && open === item.label && (
                    <motion.div
                      initial={reduce ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 w-72 border border-border bg-background shadow-xl shadow-navy/10"
                    >
                      <ul className="flex flex-col py-2">
                        {item.children.map((child) => (
                          <li
                            key={child.href}
                            className="relative"
                            onMouseEnter={() => setOpenSub(child.children ? child.label : null)}
                            onMouseLeave={() => setOpenSub(null)}
                          >
                            <Link
                              href={child.href}
                              className="flex items-center justify-between gap-2 border-l-2 border-transparent px-5 py-3 text-sm font-medium text-navy transition-colors hover:border-brand-accent hover:bg-secondary"
                            >
                              <span className="flex flex-col gap-0.5">
                                {child.label}
                                {child.description && (
                                  <span className="text-xs font-normal text-muted-foreground">{child.description}</span>
                                )}
                              </span>
                              {child.children && <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />}
                            </Link>
                            <AnimatePresence>
                              {child.children && openSub === child.label && (
                                <motion.ul
                                  initial={reduce ? false : { opacity: 0, x: -6 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: -6 }}
                                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                                  className="absolute top-0 left-full w-60 border border-border bg-background py-2 shadow-xl shadow-navy/10"
                                >
                                  {child.children.map((grandchild) => (
                                    <li key={grandchild.href}>
                                      <Link
                                        href={grandchild.href}
                                        className="block border-l-2 border-transparent px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-brand-accent hover:bg-secondary"
                                      >
                                        {grandchild.label}
                                      </Link>
                                    </li>
                                  ))}
                                </motion.ul>
                              )}
                            </AnimatePresence>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact#quote" className={buttonClass('primary', 'hidden h-11 px-5 sm:inline-flex')}>
            Request a Quote
          </Link>
          <button
            type="button"
            className={cn('grid size-11 place-items-center xl:hidden', solid ? 'text-navy' : 'text-navy-foreground')}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-6" aria-hidden />
          </button>
        </div>
      </div>
    </header>

    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={reduce ? false : { x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] flex h-dvh flex-col bg-background text-navy xl:hidden"
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-6">
            <Logo />
            <button
              type="button"
              aria-label="Close menu"
              className="grid size-10 place-items-center text-navy"
              onClick={() => setMobileOpen(false)}
            >
              <X className="size-6" aria-hidden />
            </button>
          </div>
          <nav
            aria-label="Mobile"
            className="flex-1 touch-pan-y overflow-y-auto overscroll-contain px-6 pt-1 pb-8"
          >
            <ul className="flex flex-col">
              {mainNav.map((item) => (
                <li key={item.label} className="border-b border-border">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 py-2.5 font-heading text-lg font-semibold text-navy"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-expanded={mobileSection === item.label}
                        aria-label={`Toggle ${item.label} submenu`}
                        className="grid size-10 place-items-center text-navy"
                        onClick={() => setMobileSection(mobileSection === item.label ? null : item.label)}
                      >
                        <ChevronDown
                          className={cn(
                            'size-5 transition-transform duration-300 ease-out',
                            mobileSection === item.label && 'rotate-180',
                          )}
                          aria-hidden
                        />
                      </button>
                    )}
                  </div>
                  <AnimatePresence initial={false}>
                    {item.children && mobileSection === item.label && (
                      <motion.ul
                        key="submenu"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col gap-1 overflow-hidden pb-3"
                      >
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-2 text-base font-medium text-muted-foreground transition-colors hover:text-primary"
                            >
                              {child.label}
                            </Link>
                            {child.children && (
                              <ul className="ml-4 flex flex-col gap-1 border-l border-border pl-4">
                                {child.children.map((grandchild) => (
                                  <li key={grandchild.href}>
                                    <Link
                                      href={grandchild.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="block py-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                                    >
                                      {grandchild.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
            <Link
              href="/contact#quote"
              onClick={() => setMobileOpen(false)}
              className={buttonClass('primary', 'mt-5 w-full')}
            >
              Request a Quote
            </Link>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  )
}
