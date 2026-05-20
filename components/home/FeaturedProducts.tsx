/**
 * RENDERING DECISION
 * Strategy:   use cache — hours
 * Reason:     Product data is SEO-relevant and updated a few times a day at most.
 *             Shared across all visitors — no personalisation needed.
 * Tags:       products — busted by any product catalogue update
 * Latency:    200ms (simulated products API)
 */

import { cacheLife, cacheTag } from 'next/cache'
import { CacheBadge } from '@/components/CacheBadge'
import { getFeaturedProducts } from '@/lib/mock-data/products'
import Link from 'next/link'

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(price)
}

export async function FeaturedProducts() {
  'use cache'
  cacheLife('hours')
  cacheTag('products')

  const products = await getFeaturedProducts()

  return (
    <section className="relative px-4 py-16 sm:px-6">
      <CacheBadge name="FeaturedProducts" cacheLife="hours" tags={['products']} />
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Featured</h2>
            <p className="mt-1 text-sm text-zinc-500">Handpicked by our team this week</p>
          </div>
          <Link href="/products" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
            View all →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group block rounded-xl border border-zinc-100 bg-white p-4 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex aspect-square items-center justify-center rounded-lg bg-zinc-100 text-sm text-zinc-400">
                {product.category}
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                {product.category}
              </p>
              <h3 className="mt-1 text-sm font-semibold text-zinc-900 group-hover:underline">
                {product.name}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-zinc-700">
                from {formatPrice(89)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
