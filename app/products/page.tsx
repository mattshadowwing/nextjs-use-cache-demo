import { Suspense } from 'react'
import { ProductGrid } from '@/components/products/ProductGrid'
import { FilterSidebar } from '@/components/products/FilterSidebar'
import { ActiveFilters } from '@/components/products/ActiveFilters'
import { DemoControlsPanel } from '@/components/DemoControlsPanel'
import { bustAllProducts } from '@/app/actions/revalidate'

/**
 * RENDERING DECISION — Product Listing Page
 * Strategy:   Static page shell + dynamic content wrapper inside <Suspense>
 * Reason:     `searchParams` is a runtime API. With cacheComponents: true, accessing it
 *             outside a <Suspense> boundary causes a prerender error.
 *             The fix: pass the searchParams Promise to a non-cached child component
 *             inside <Suspense>. That component awaits it and passes resolved values
 *             to the cached sub-components. The cached components (FilterSidebar,
 *             ProductGrid) then serve from cache per their prop combination.
 *
 * Child boundaries:
 *   FilterSidebar — days   (category list, rarely changes) — cached per activeCategory prop
 *   ProductGrid   — hours  (catalogue, tag: products)      — cached per category prop
 *   ActiveFilters — DYNAMIC (reflects URL params, synchronous, no cache)
 *
 * Old ISR equivalent: export const revalidate = 3600
 * New model: ProductGrid uses cacheLife('hours') + cacheTag('products')
 */

type SearchParamsPromise = Promise<{ [key: string]: string | string[] | undefined }>

export default function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParamsPromise
}) {
  const showControls =
    process.env.NODE_ENV === 'development' ||
    process.env.NEXT_PUBLIC_SHOW_CACHE_INSPECTOR === 'true'

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">All Products</h1>
      </div>

      {/* searchParams access moved inside Suspense — required with cacheComponents: true */}
      <Suspense
        fallback={
          <div className="flex flex-col gap-8 lg:flex-row">
            <div className="h-48 w-48 animate-pulse rounded-xl bg-zinc-100" />
            <div className="flex-1 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-64 animate-pulse rounded-xl border border-zinc-100 bg-zinc-50" />
              ))}
            </div>
          </div>
        }
      >
        <ProductsContent searchParams={searchParams} showControls={showControls} />
      </Suspense>
    </main>
  )
}

/** Non-cached component — reads runtime searchParams, passes resolved values to cached sub-components. */
async function ProductsContent({
  searchParams,
  showControls,
}: {
  searchParams: SearchParamsPromise
  showControls: boolean
}) {
  const params = await searchParams
  const category = typeof params.category === 'string' ? params.category : undefined

  return (
    <>
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* FilterSidebar: cached days — category list, cached per activeCategory prop */}
        <FilterSidebar activeCategory={category} />

        <div className="flex-1">
          {/* ActiveFilters: not cached — reflects live URL params, synchronous */}
          <div className="mb-5">
            <ActiveFilters category={category} />
          </div>

          {/* ProductGrid: cached hours — catalogue data, tag: products */}
          <ProductGrid category={category} />
        </div>
      </div>

      {showControls && (
        <DemoControlsPanel
          controls={[
            {
              label: 'Bust all products',
              description: 'updateTag("products") — forces ProductGrid to re-fetch on next request',
              tag: 'products',
              action: bustAllProducts,
            },
          ]}
        />
      )}
    </>
  )
}
