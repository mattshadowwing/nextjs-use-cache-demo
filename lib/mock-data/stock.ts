export type StockInfo = {
  slug: string
  inStock: boolean
  quantity: number
  /** ISO 8601 timestamp of when this check was performed. */
  lastChecked: string
}

// Mutable — the revalidation demo can update quantities at runtime.
const mockStockLevels: Record<string, number> = {
  'red-accent-chair': 3,
  'walnut-writing-desk': 7,
  'arc-floor-lamp': 12,
  'adjustable-desk-lamp': 0,
  'linen-cloud-sofa': 2,
  'speckled-ceramic-vase': 24,
  'merino-wool-throw': 18,
  'marble-side-table': 5,
}

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Intentionally slow — 800ms — to make the streaming boundary visible in the UI.
export async function getStock(slug: string): Promise<StockInfo> {
  await delay(800)
  const quantity = mockStockLevels[slug] ?? 0
  return {
    slug,
    inStock: quantity > 0,
    quantity,
    lastChecked: new Date().toISOString(),
  }
}
