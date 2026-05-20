/**
 * RENDERING DECISION
 * Strategy:   use cache — minutes
 * Reason:     Prices can change (sales, promotions) but don't need to be real-time.
 *             Cached shorter than product info so a pricing change propagates quickly.
 *             Revalidating "pricing" busts ALL pricing blocks across all PDPs at once.
 * Tags:       pricing
 * Latency:    300ms (simulated pricing API)
 */

import { cacheLife, cacheTag } from 'next/cache'
import { CacheBadge } from '@/components/CacheBadge'
import { getPricing } from '@/lib/mock-data/pricing'

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(price)
}

export async function PricingBlock({ slug }: { slug: string }) {
  'use cache'
  cacheLife('minutes')
  cacheTag('pricing')

  const pricing = await getPricing(slug)

  return (
    <div className="relative">
      <CacheBadge name="PricingBlock" cacheLife="minutes" tags={['pricing']} />
      <div className="flex items-baseline gap-3">
        {pricing.salePrice ? (
          <>
            <span className="text-2xl font-bold text-zinc-900">
              {formatPrice(pricing.salePrice)}
            </span>
            <span className="text-base text-zinc-400 line-through">
              {formatPrice(pricing.price)}
            </span>
            <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">
              {pricing.saleLabel}
            </span>
          </>
        ) : (
          <span className="text-2xl font-bold text-zinc-900">{formatPrice(pricing.price)}</span>
        )}
      </div>
    </div>
  )
}
