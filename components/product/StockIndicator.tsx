/**
 * RENDERING DECISION
 * Strategy:   No cache — fully dynamic, streams via <Suspense>
 * Reason:     Live inventory check. Quantity can change between any two requests (sales,
 *             restocks, reservations). Serving stale stock data risks overselling.
 *             This is the intentional opt-out — the 800ms latency is visible in the UI
 *             on a cache miss, demonstrating the value of the cached boundaries above it.
 */

import { getStock } from '@/lib/mock-data/stock'
import { DynamicBadge } from '@/components/CacheBadge'

export async function StockIndicator({ slug }: { slug: string }) {
  const stock = await getStock(slug)

  return (
    <div className="relative flex items-center gap-2">
      <DynamicBadge name="StockIndicator" />
      <div
        className={`h-2 w-2 rounded-full ${stock.inStock ? 'bg-emerald-500' : 'bg-red-400'}`}
        aria-hidden="true"
      />
      <span className="text-sm font-medium text-zinc-700">
        {stock.inStock ? (
          <>
            In stock
            {stock.quantity <= 5 && (
              <span className="ml-1.5 text-amber-600">— only {stock.quantity} left</span>
            )}
          </>
        ) : (
          'Out of stock'
        )}
      </span>
      <span className="ml-auto text-[10px] text-zinc-400">
        Live · checked {new Date(stock.lastChecked).toLocaleTimeString()}
      </span>
    </div>
  )
}

export function StockIndicatorFallback() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-2 animate-pulse rounded-full bg-zinc-300" />
      <span className="text-sm text-zinc-400">Checking stock…</span>
    </div>
  )
}
