import { CartItemList } from '@/components/cart/CartItemList'
import { CartSummary } from '@/components/cart/CartSummary'
import { CheckoutButton } from '@/components/cart/CheckoutButton'

/**
 * RENDERING DECISION — Cart Page
 * Strategy:   Fully dynamic — NO use cache anywhere in this route
 * Reason:     Cart contents are user-specific. Caching at the server level without
 *             'use cache: private' would risk serving one user's cart to another.
 *             The intentional absence of 'use cache' here demonstrates the opt-in model:
 *             dynamic is the default, caching is an explicit choice.
 *
 * Contrast with the other pages:
 *   /              — long-lived cache + short-lived cache + streaming
 *   /products      — cached grid, dynamic filters
 *   /products/slug — nested boundaries at hours/minutes + dynamic stock
 *   /cart          — nothing cached (this page)
 *
 * If user-specific caching were needed in future, 'use cache: private' would scope
 * the cache entry to the individual session rather than being shared.
 */
export default function CartPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-zinc-900">Your cart</h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <CartItemList />

          {/* No cache here — this is intentional. User-specific data should never be
              cached at the server level without 'use cache: private'. */}
          <div className="mt-6 rounded-xl border border-dashed border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-400">
            <span className="font-semibold text-zinc-500">Demo note:</span> There is no{' '}
            <code className="rounded bg-zinc-200 px-1 font-mono text-zinc-600">&#39;use cache&#39;</code>{' '}
            anywhere in this route — dynamic by default is intentional. This page contrasts with{' '}
            <code className="rounded bg-zinc-200 px-1 font-mono text-zinc-600">/products</code> and{' '}
            <code className="rounded bg-zinc-200 px-1 font-mono text-zinc-600">/products/[slug]</code>{' '}
            which use explicit cache boundaries.
          </div>
        </div>

        <div>
          <CartSummary />
          <CheckoutButton />
        </div>
      </div>
    </main>
  )
}
