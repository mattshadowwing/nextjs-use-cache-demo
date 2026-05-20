/**
 * RENDERING DECISION
 * Strategy:   use cache — days
 * Reason:     Filter options (category list) rarely change. Cached separately from the
 *             product grid so a category addition doesn't require busting product details.
 * Tags:       (none — time-based only)
 * Latency:    200ms (piggybacks on the same products fetch)
 */

import { cacheLife } from 'next/cache'
import { CacheBadge } from '@/components/CacheBadge'
import { getProducts } from '@/lib/mock-data/products'
import Link from 'next/link'

export async function FilterSidebar({ activeCategory }: { activeCategory?: string }) {
  'use cache'
  cacheLife('days')

  const products = await getProducts()
  const categories = Array.from(new Set(products.map((p) => p.category))).sort()

  return (
    <aside className="relative w-full shrink-0 lg:w-48">
      <CacheBadge name="FilterSidebar" cacheLife="days" />
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Category
      </h2>
      <ul className="space-y-1">
        <li>
          <Link
            href="/products"
            className={`block rounded-lg px-3 py-1.5 text-sm transition-colors ${
              !activeCategory
                ? 'bg-zinc-900 font-medium text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
            }`}
          >
            All
          </Link>
        </li>
        {categories.map((cat) => (
          <li key={cat}>
            <Link
              href={`/products?category=${encodeURIComponent(cat)}`}
              className={`block rounded-lg px-3 py-1.5 text-sm transition-colors ${
                activeCategory === cat
                  ? 'bg-zinc-900 font-medium text-white'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
            >
              {cat}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}
