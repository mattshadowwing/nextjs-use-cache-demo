export type Product = {
  id: string
  slug: string
  name: string
  description: string
  longDescription: string
  category: string
  imageUrl: string
  isFeatured: boolean
  relatedSlugs: string[]
}

const mockProducts: Product[] = [
  {
    id: '1',
    slug: 'red-accent-chair',
    name: 'Red Accent Chair',
    description: 'A bold statement piece for any living room.',
    longDescription:
      'Solid oak frame with premium linen upholstery in rich cardinal red. Angled legs and deep seat cushion. A conversation starter that earns its keep.',
    category: 'Furniture',
    imageUrl: '/images/red-accent-chair.jpg',
    isFeatured: true,
    relatedSlugs: ['walnut-writing-desk', 'arc-floor-lamp', 'marble-side-table'],
  },
  {
    id: '2',
    slug: 'walnut-writing-desk',
    name: 'Walnut Writing Desk',
    description: 'Handcrafted solid walnut with two drawers and cable management.',
    longDescription:
      'Sustainably sourced North American black walnut. Live-edge top, hand-rubbed oil finish. Two dovetail drawers and a rear cable channel keep your workspace clean.',
    category: 'Furniture',
    imageUrl: '/images/walnut-writing-desk.jpg',
    isFeatured: true,
    relatedSlugs: ['red-accent-chair', 'adjustable-desk-lamp', 'marble-side-table'],
  },
  {
    id: '3',
    slug: 'arc-floor-lamp',
    name: 'Arc Floor Lamp',
    description: 'Sweeping brass arc with a linen shade. Dimmable.',
    longDescription:
      'Spun brass arm on a weighted marble base. 200cm arc reaches over sofas and reading nooks. Includes an inline dimmer and Edison-compatible socket.',
    category: 'Lighting',
    imageUrl: '/images/arc-floor-lamp.jpg',
    isFeatured: true,
    relatedSlugs: ['red-accent-chair', 'linen-cloud-sofa', 'speckled-ceramic-vase'],
  },
  {
    id: '4',
    slug: 'adjustable-desk-lamp',
    name: 'Adjustable Desk Lamp',
    description: 'Articulating arm, warm/cool modes, USB-C charging port.',
    longDescription:
      'Three-axis articulating arm lets you aim light exactly where you need it. Two colour temperatures (2700K / 5000K), five brightness levels, and a built-in USB-C port.',
    category: 'Lighting',
    imageUrl: '/images/adjustable-desk-lamp.jpg',
    isFeatured: false,
    relatedSlugs: ['walnut-writing-desk', 'arc-floor-lamp'],
  },
  {
    id: '5',
    slug: 'linen-cloud-sofa',
    name: 'Linen Cloud Sofa',
    description: 'Sink-in comfort. Belgian linen. Modular.',
    longDescription:
      'Ultra-deep seat cushions filled with down-alternative cluster fibre. Belgian linen slipcover is fully washable. Available in three widths; all sections connect.',
    category: 'Furniture',
    imageUrl: '/images/linen-cloud-sofa.jpg',
    isFeatured: true,
    relatedSlugs: ['arc-floor-lamp', 'merino-wool-throw', 'speckled-ceramic-vase'],
  },
  {
    id: '6',
    slug: 'speckled-ceramic-vase',
    name: 'Speckled Ceramic Vase',
    description: 'Hand-thrown stoneware with an ash glaze. Each one unique.',
    longDescription:
      'Thrown on a kick wheel and fired at stoneware temperature. The ash glaze pools and breaks unpredictably, ensuring no two are identical. Watertight.',
    category: 'Decor',
    imageUrl: '/images/speckled-ceramic-vase.jpg',
    isFeatured: false,
    relatedSlugs: ['merino-wool-throw', 'arc-floor-lamp'],
  },
  {
    id: '7',
    slug: 'merino-wool-throw',
    name: 'Merino Wool Throw',
    description: 'Superfine merino. Naturally temperature-regulating.',
    longDescription:
      '100% extra-fine 18.5-micron merino from a single New Zealand farm. Naturally lanolin-rich, odour-resistant, and machine washable on a wool cycle. 140 × 200 cm.',
    category: 'Textiles',
    imageUrl: '/images/merino-wool-throw.jpg',
    isFeatured: false,
    relatedSlugs: ['linen-cloud-sofa', 'speckled-ceramic-vase'],
  },
  {
    id: '8',
    slug: 'marble-side-table',
    name: 'Marble Side Table',
    description: 'Honed Calacatta marble top on a blackened steel base.',
    longDescription:
      'Bookmatched Calacatta marble slab, honed to a matte finish. 10mm blackened steel hairpin legs. 45 cm diameter — the ideal beside-the-sofa size.',
    category: 'Furniture',
    imageUrl: '/images/marble-side-table.jpg',
    isFeatured: false,
    relatedSlugs: ['red-accent-chair', 'walnut-writing-desk', 'linen-cloud-sofa'],
  },
]

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getProducts(): Promise<Product[]> {
  await delay(200)
  return mockProducts
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  await delay(200)
  return mockProducts.find((p) => p.slug === slug)
}

export async function getFeaturedProducts(): Promise<Product[]> {
  await delay(200)
  return mockProducts.filter((p) => p.isFeatured)
}

export async function getRelatedProducts(slug: string): Promise<Product[]> {
  await delay(200)
  const product = mockProducts.find((p) => p.slug === slug)
  if (!product) return []
  return product.relatedSlugs
    .map((s) => mockProducts.find((p) => p.slug === s))
    .filter(Boolean) as Product[]
}

export function getAllProductSlugs(): string[] {
  return mockProducts.map((p) => p.slug)
}
