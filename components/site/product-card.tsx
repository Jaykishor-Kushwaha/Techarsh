import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '@/lib/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex h-full flex-col border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:border-navy/40 hover:shadow-xl hover:shadow-navy/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 bg-background/95 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-navy shadow-sm backdrop-blur-xs">
          {product.code}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
        <h3 className="text-xl font-bold text-navy transition-colors group-hover:text-primary">{product.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{product.short}</p>
        <span className="mt-3 flex items-center justify-between border-t border-border pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          Explore Product
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden
          />
        </span>
      </div>
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary to-brand-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
    </Link>
  )
}
