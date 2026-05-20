import { HeroBanner } from '@/components/home/HeroBanner'
import { PromoBanner } from '@/components/home/PromoBanner'
import { USPStrip } from '@/components/home/USPStrip'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { DemoControlsPanel } from '@/components/DemoControlsPanel'
import { triggerPromoUpdate, bustAllProducts } from '@/app/actions/revalidate'

/**
 * RENDERING DECISION — Homepage
 * Strategy:   Static shell (no use cache at page level) + nested cache boundaries (PPR)
 * Reason:     The page function itself has no data dependency — it's just composition.
 *             Each sub-component declares its own cache boundary and lifetime independently.
 *             This is the "per-component, not per-route" model.
 *
 * Child boundaries:
 *   HeroBanner      — days    (static copy)
 *   PromoBanner     — minutes (CMS-driven, tag: promos)
 *   FeaturedProducts— hours   (catalogue, tag: products)
 *   USPStrip        — days    (static copy)
 */
export default function HomePage() {
  const showControls =
    process.env.NODE_ENV === 'development' ||
    process.env.NEXT_PUBLIC_SHOW_CACHE_INSPECTOR === 'true'

  return (
    <main>
      <HeroBanner />
      <PromoBanner />
      <FeaturedProducts />
      <USPStrip />

      {showControls && (
        <DemoControlsPanel
          controls={[
            {
              label: 'Trigger promo update',
              description: 'revalidateTag("promos") — rotates mock CMS promo',
              tag: 'promos',
              action: triggerPromoUpdate,
            },
            {
              label: 'Bust all products',
              description: 'revalidateTag("products") — clears FeaturedProducts cache',
              tag: 'products',
              action: bustAllProducts,
            },
          ]}
        />
      )}
    </main>
  )
}
