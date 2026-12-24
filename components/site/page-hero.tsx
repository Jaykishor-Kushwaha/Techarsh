import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { Eyebrow } from './section-heading'

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumbs = [],
}: {
  eyebrow: string
  title: string
  description?: string
  image: string
  crumbs?: { label: string; href?: string }[]
}) {
  return (
    <section className="relative isolate flex min-h-[62vh] items-end overflow-hidden bg-navy pt-32 pb-16 md:pb-20">
      <Image src={image || '/placeholder.svg'} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/75 to-navy/40" />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 lg:px-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-navy-foreground/60">
            <li>
              <Link href="/" className="hover:text-navy-foreground">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <ChevronRight className="size-3" aria-hidden />
                {c.href ? (
                  <Link href={c.href} className="hover:text-navy-foreground">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-navy-foreground">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Eyebrow tone="light">{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-balance text-4xl font-bold leading-[1.05] text-navy-foreground md:text-6xl">{title}</h1>
        {description && (
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-navy-foreground/75">{description}</p>
        )}
      </div>
    </section>
  )
}
