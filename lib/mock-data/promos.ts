export type Promo = {
  id: string
  badge: string
  headline: string
  subtext: string
  cta: string
  ctaHref: string
  accentColor: string
}

const mockPromos: Promo[] = [
  {
    id: 'summer-sale',
    badge: 'Limited time',
    headline: 'Summer Sale — up to 40% off',
    subtext: 'Selected furniture and lighting. Ends Sunday.',
    cta: 'Shop the sale',
    ctaHref: '/products',
    accentColor: 'amber',
  },
  {
    id: 'new-arrivals',
    badge: 'Just landed',
    headline: 'New Arrivals: The Autumn Edit',
    subtext: 'Warm tones, natural materials. Twelve new pieces.',
    cta: 'See what\'s new',
    ctaHref: '/products',
    accentColor: 'orange',
  },
  {
    id: 'free-shipping',
    badge: 'This week only',
    headline: 'Free shipping on every order',
    subtext: 'No minimum spend. Standard and express available.',
    cta: 'Start shopping',
    ctaHref: '/products',
    accentColor: 'teal',
  },
]

// In-memory mutable index simulates a CMS state change.
// Not persisted across restarts — fine for a demo.
let activePromoIndex = 0

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getActivePromo(): Promise<Promo> {
  await delay(150)
  return mockPromos[activePromoIndex % mockPromos.length]
}

export async function getAllPromos(): Promise<Promo[]> {
  await delay(150)
  return mockPromos
}

/** Rotate to the next promo. Called by the revalidation Server Action. */
export function rotatePromo(): void {
  activePromoIndex = (activePromoIndex + 1) % mockPromos.length
}
