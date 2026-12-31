import type { MetadataRoute } from 'next'
import { products } from '@/lib/products'
import { siteUrl } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/products', '/manufacturing', '/quality', '/industries', '/resources', '/contact']
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: 'monthly' as const, priority: p === '' ? 1 : 0.8 })),
    ...products.map((p) => ({ url: `${siteUrl}/products/${p.slug}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
}
