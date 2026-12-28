import Image from 'next/image'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

const layout = [
  'md:col-span-4 md:row-span-2',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-3',
  'md:col-span-3',
  'md:col-span-2',
  'md:col-span-4',
]

export function Gallery({ images }: { images: { src: string; alt: string; caption: string }[] }) {
  return (
    <div className="grid auto-rows-[220px] grid-cols-1 gap-3 md:auto-rows-[260px] md:grid-cols-6">
      {images.map((img, i) => (
        <Reveal key={img.src + i} delay={(i % 3) * 0.06} className={cn('group relative overflow-hidden bg-secondary', layout[i % layout.length])}>
          <figure className="relative h-full w-full">
            <Image
              src={img.src || '/placeholder.svg'}
              alt={img.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <figcaption className="absolute bottom-0 left-0 bg-navy px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy-foreground">
              {img.caption}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}
