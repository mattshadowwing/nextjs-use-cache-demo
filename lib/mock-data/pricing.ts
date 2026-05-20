export type PriceInfo = {
  slug: string
  price: number
  currency: string
  salePrice: number | null
  saleLabel: string | null
}

type PricingEntry = {
  price: number
  salePrice?: number
  saleLabel?: string
}

// Prices in whole-dollar USD. Mutable for the pricing revalidation demo.
const mockPricingData: Record<string, PricingEntry> = {
  'red-accent-chair':    { price: 649,  salePrice: 499,  saleLabel: '23% off' },
  'walnut-writing-desk': { price: 1299 },
  'arc-floor-lamp':      { price: 349 },
  'adjustable-desk-lamp':{ price: 129,  salePrice: 99,   saleLabel: '24% off' },
  'linen-cloud-sofa':    { price: 2499 },
  'speckled-ceramic-vase':{ price: 89 },
  'merino-wool-throw':   { price: 149,  salePrice: 119,  saleLabel: '20% off' },
  'marble-side-table':   { price: 399 },
}

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getPricing(slug: string): Promise<PriceInfo> {
  await delay(300)
  const entry = mockPricingData[slug]
  if (!entry) {
    return { slug, price: 0, currency: 'USD', salePrice: null, saleLabel: null }
  }
  return {
    slug,
    price: entry.price,
    currency: 'USD',
    salePrice: entry.salePrice ?? null,
    saleLabel: entry.saleLabel ?? null,
  }
}

export async function getAllPricing(): Promise<Record<string, PriceInfo>> {
  await delay(300)
  return Object.fromEntries(
    Object.entries(mockPricingData).map(([slug, entry]) => [
      slug,
      {
        slug,
        price: entry.price,
        currency: 'USD',
        salePrice: entry.salePrice ?? null,
        saleLabel: entry.saleLabel ?? null,
      },
    ])
  )
}
