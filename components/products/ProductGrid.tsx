/**
 * RENDERING DECISION
 * Strategy:   use cache — hours
 * Reason:     Product catalogue data is SEO-critical, shared across all visitors.
 *             Invalidated on-demand when a product is updated, not on a timer.
 * Tags:       products
 * Latency:    200ms (simulated products API)
 */

import { cacheLife, cacheTag } from 'next/cache'
import { CacheBadge } from '@/components/CacheBadge'
import { getProducts } from '@/lib/mock-data/products'
import type { Product } from '@/lib/mock-data/products'
import Link from 'next/link'

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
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
      <p className="mt-1 text-sm text-zinc-500 line-clamp-2">{product.description}</p>
    </Link>
  )
}

export async function ProductGrid({ category }: { category?: string }) {
  'use cache'
  cacheLife('hours')
  cacheTag('products')

  const allProducts = await getProducts()
  const products = category
    ? allProducts.filter((p) => p.category === category)
    : allProducts

  if (products.length === 0) {
    return (
      <div className="relative flex h-48 items-center justify-center text-sm text-zinc-400">
        <CacheBadge name="ProductGrid" cacheLife="hours" tags={['products']} />
        No products in this category.
      </div>
    )
  }

  return (
    <div className="relative">
      <CacheBadge name="ProductGrid" cacheLife="hours" tags={['products']} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  )
}
