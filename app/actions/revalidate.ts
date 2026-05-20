'use server'

import { updateTag } from 'next/cache'
import { rotatePromo } from '@/lib/mock-data/promos'

/** Simulates a CMS promo change. Rotates mock data then immediately expires the promos cache. */
export async function triggerPromoUpdate() {
  rotatePromo()
  updateTag('promos')
}

/** Simulates a product catalogue update. Expires all product-list caches. */
export async function bustAllProducts() {
  updateTag('products')
}

/** Simulates a single product page update. Only expires that product's detail cache. */
export async function triggerProductDetailUpdate(slug: string) {
  updateTag(`product-${slug}`)
}

/** Simulates a pricing change. Expires pricing blocks across all PDPs at once. */
export async function triggerPricingUpdate() {
  updateTag('pricing')
}
