import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { ProductInfo } from '@/components/product/ProductInfo'
import { PricingBlock } from '@/components/product/PricingBlock'
import { StockIndicator, StockIndicatorFallback } from '@/components/product/StockIndicator'
import { RelatedProducts } from '@/components/product/RelatedProducts'
import { DemoControlsPanel } from '@/components/DemoControlsPanel'
import { triggerProductDetailUpdate, triggerPricingUpdate, bustAllProducts } from '@/app/actions/revalidate'
import { getAllProductSlugs } from '@/lib/mock-data/products'

/**
 * RENDERING DECISION — Product Detail Page (the centrepiece)
 * Strategy:   Nested use cache boundaries at different lifetimes; one fully dynamic component
 * Reason:     Each data source has a different freshness requirement. Decoupling them means:
 *             - busting product-${slug} only affects that product's info and nothing else
 *             - busting "pricing" refreshes all PDP pricing blocks simultaneously
 *             - StockIndicator is NEVER cached — live inventory must be per-request
 *
 * Child boundaries:
 *   ProductInfo     — hours    (SEO content, tag: product-${slug}, products)
 *   PricingBlock    — minutes  (pricing data, tag: pricing)
 *   StockIndicator  — DYNAMIC  (streams via Suspense, ~800ms latency visible in UI)
 *   RelatedProducts — hours    (editorial, tag: products)
 *
 * Old model: one route-level `export const revalidate = X` — everything or nothing.
 * New model: each boundary decides independently. Per-component, not per-route.
 */

export async function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  // getAllProductSlugs() is synchronous (no async/setTimeout) — safe to call in page body
  // with cacheComponents: true. Avoids an uncached async getProduct() call.
  if (!getAllProductSlugs().includes(slug)) notFound()

  const showControls =
    process.env.NODE_ENV === 'development' ||
    process.env.NEXT_PUBLIC_SHOW_CACHE_INSPECTOR === 'true'

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Left: product info (cached hours) + pricing (cached minutes) */}
        <div>
          {/* ProductInfo: cached hours — name, description, images */}
          <ProductInfo slug={slug} />

          <div className="mt-6 space-y-4 border-t border-zinc-100 pt-6">
            {/* PricingBlock: cached minutes — price can change, not per-request */}
            <Suspense
              fallback={
                <div className="h-8 w-32 animate-pulse rounded bg-zinc-100" />
              }
            >
              <PricingBlock slug={slug} />
            </Suspense>

            {/* StockIndicator: NOT cached — streams in ~800ms, makes the boundary visible */}
            <Suspense fallback={<StockIndicatorFallback />}>
              <StockIndicator slug={slug} />
            </Suspense>

            <button className="mt-2 w-full rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90">
              Add to cart
            </button>
          </div>
        </div>

        {/* Right: cache decision annotation (visible in demo) */}
        <div className="hidden lg:block">
          <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50 p-6 text-xs text-zinc-500">
            <p className="mb-3 font-semibold uppercase tracking-wider text-zinc-400">
              Cache boundaries on this page
            </p>
            <ul className="space-y-2 font-mono">
              <li>
                <span className="text-emerald-600">ProductInfo</span> — hours · tags:{' '}
                <span className="text-blue-600">product-{slug}</span>,{' '}
                <span className="text-blue-600">products</span>
              </li>
              <li>
                <span className="text-amber-600">PricingBlock</span> — minutes · tags:{' '}
                <span className="text-blue-600">pricing</span>
              </li>
              <li>
                <span className="text-red-500">StockIndicator</span> — DYNAMIC (no cache)
              </li>
              <li>
                <span className="text-emerald-600">RelatedProducts</span> — hours · tags:{' '}
                <span className="text-blue-600">products</span>
              </li>
            </ul>
            <p className="mt-4 leading-relaxed">
              The page shell renders instantly from cache. Stock streams in after ~800ms —
              watch the fallback skeleton in the browser. Use the Demo Controls to revalidate
              individual boundaries without affecting others.
            </p>
          </div>
        </div>
      </div>

      {/* RelatedProducts: cached hours — editorial suggestions */}
      <Suspense
        fallback={
          <div className="mt-20">
            <div className="mb-6 h-6 w-40 animate-pulse rounded bg-zinc-100" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-64 animate-pulse rounded-xl bg-zinc-50" />
              ))}
            </div>
          </div>
        }
      >
        <RelatedProducts slug={slug} />
      </Suspense>

      {showControls && (
        <DemoControlsPanel
          controls={[
            {
              label: `Bust product-${slug}`,
              description: `updateTag("product-${slug}") — only this product's info re-fetches`,
              tag: `product-${slug}`,
              // Inline server action — captures slug from closure. A plain arrow function
              // cannot be passed to a Client Component; 'use server' makes it serializable.
              action: async () => {
                'use server'
                await triggerProductDetailUpdate(slug)
              },
            },
            {
              label: 'Bust all pricing',
              description: 'updateTag("pricing") — refreshes PricingBlock on every PDP at once',
              tag: 'pricing',
              action: triggerPricingUpdate,
            },
            {
              label: 'Bust all products',
              description: 'updateTag("products") — clears ProductGrid + RelatedProducts',
              tag: 'products',
              action: bustAllProducts,
            },
          ]}
        />
      )}
    </main>
  )
}
