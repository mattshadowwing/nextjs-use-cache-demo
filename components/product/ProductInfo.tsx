/**
 * RENDERING DECISION
 * Strategy:   use cache — hours
 * Reason:     Product name, description, and images are SEO-critical and change infrequently.
 *             Cached per-slug so busting one product doesn't affect others.
 * Tags:       product-${slug}, products
 * Latency:    200ms (simulated products API)
 */

import { cacheLife, cacheTag } from 'next/cache'
import { CacheBadge } from '@/components/CacheBadge'
import { getProduct } from '@/lib/mock-data/products'

export async function ProductInfo({ slug }: { slug: string }) {
  'use cache'
  cacheLife('hours')
  cacheTag(`product-${slug}`)
  cacheTag('products')

  const product = await getProduct(slug)
  if (!product) return null

  return (
    <div className="relative">
      <CacheBadge
        name="ProductInfo"
        cacheLife="hours"
        tags={[`product-${slug}`, 'products']}
      />
      <div className="mb-6 flex aspect-[4/3] items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400">
        <div className="text-center">
          <p className="text-lg font-medium">{product.category}</p>
          <p className="mt-1 text-sm">Image placeholder</p>
        </div>
      </div>

      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
        {product.category}
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
        {product.name}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-zinc-600">{product.longDescription}</p>
    </div>
  )
}
