import Image from 'next/image'
import { cn } from '@/lib/utils'

export function IndustryCard({
  name,
  description,
  image,
  className,
}: {
  name: string
  description: string
  image: string
  className?: string
}) {
  return (
    <article className={cn('group relative isolate flex min-h-80 flex-col justify-end overflow-hidden bg-navy p-7', className)}>
      <Image
        src={image || '/placeholder.svg'}
        alt=""
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/60 to-navy/10" />
      <h3 className="text-xl font-bold text-navy-foreground md:text-2xl">{name}</h3>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-navy-foreground/75">
        {description}
      </p>
      <span aria-hidden className="mt-6 h-0.5 w-10 bg-brand-accent transition-all duration-500 group-hover:w-20" />
    </article>
  )
}
