/**
 * RENDERING DECISION
 * Strategy:   use cache — days
 * Reason:     Static marketing copy. Changes only with deliberate deploy or explicit tag bust.
 *             No user-specific content, no external data dependency.
 * Tags:       (none — time-based expiry only)
 * Latency:    0ms (no data fetch, pure markup)
 */

import { cacheLife } from 'next/cache'
import { CacheBadge } from '@/components/CacheBadge'
import Link from 'next/link'

export async function HeroBanner() {
  'use cache'
  cacheLife('days')

  return (
    <section className="relative bg-zinc-900 px-4 py-20 text-white sm:px-6 sm:py-28">
      <CacheBadge name="HeroBanner" cacheLife="days" />
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-zinc-400">
          Handcrafted goods
        </p>
        <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Objects made to last a lifetime.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-zinc-400">
          Furniture, lighting, and decor selected for quality of craft, not pace of fashion.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/products"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-opacity hover:opacity-90"
          >
            Shop all products
          </Link>
          <Link
            href="/products?category=Furniture"
            className="rounded-full border border-zinc-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-zinc-400"
          >
            Browse furniture
          </Link>
        </div>
      </div>
    </section>
  )
}
