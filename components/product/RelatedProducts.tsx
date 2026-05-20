/**
 * RENDERING DECISION
 * Strategy:   use cache — hours
 * Reason:     Related product suggestions are editorial and infrequently updated.
 *             Shared cache entry per slug — benefits from the same products cache.
 * Tags:       products
 * Latency:    200ms (simulated products API)
 */

import { cacheLife, cacheTag } from 'next/cache'
import { CacheBadge } from '@/components/CacheBadge'
import { getRelatedProducts } from '@/lib/mock-data/products'
import Link from 'next/link'

export async function RelatedProducts({ slug }: { slug: string }) {
  'use cache'
  cacheLife('hours')
  cacheTag('products')

  const related = await getRelatedProducts(slug)
  if (related.length === 0) return null

  return (
    <section className="relative mt-20">
      <CacheBadge name="RelatedProducts" cacheLife="hours" tags={['products']} />
      <h2 className="mb-6 text-xl font-bold tracking-tight text-zinc-900">You might also like</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((product) => (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            className="group block rounded-xl border border-zinc-100 bg-zinc-50 p-4 transition-shadow hover:shadow-md"
          >
            <div className="mb-3 flex aspect-square items-center justify-center rounded-lg bg-zinc-100 text-sm text-zinc-400">
              {product.category}
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              {product.category}
            </p>
            <h3 className="mt-1 text-sm font-semibold text-zinc-900 group-hover:underline">
              {product.name}
            </h3>
            <p className="mt-1 text-xs text-zinc-500 line-clamp-2">{product.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
