/**
 * RENDERING DECISION
 * Strategy:   No cache — user-specific data
 * Reason:     Cart contents are per-user and must be accurate on every request.
 *             Caching this at the server level without 'use cache: private' would serve
 *             one user's cart to another. There is no shared value to cache here.
 *
 * Note: In a real app, cart items would be fetched from a session store or cookie.
 * This mock uses hardcoded data to keep the demo focused on the caching layer.
 */

type CartItem = {
  slug: string
  name: string
  category: string
  quantity: number
  unitPrice: number
}

const mockCartItems: CartItem[] = [
  { slug: 'red-accent-chair', name: 'Red Accent Chair', category: 'Furniture', quantity: 1, unitPrice: 499 },
  { slug: 'merino-wool-throw', name: 'Merino Wool Throw', category: 'Textiles', quantity: 2, unitPrice: 119 },
]

function formatPrice(p: number) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(p)
}

export function CartItemList() {
  return (
    <ul className="divide-y divide-zinc-100">
      {mockCartItems.map((item) => (
        <li key={item.slug} className="flex items-start gap-4 py-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-xs text-zinc-400">
            {item.category}
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-zinc-900">{item.name}</p>
            <p className="mt-0.5 text-xs text-zinc-500">{item.category}</p>
            <div className="mt-2 flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-zinc-200 px-2.5 py-1 text-sm">
                <button className="text-zinc-400 hover:text-zinc-700">−</button>
                <span className="w-4 text-center font-medium">{item.quantity}</span>
                <button className="text-zinc-400 hover:text-zinc-700">+</button>
              </div>
              <button className="text-xs text-zinc-400 hover:text-red-500">Remove</button>
            </div>
          </div>
          <p className="text-sm font-semibold text-zinc-900">
            {formatPrice(item.unitPrice * item.quantity)}
          </p>
        </li>
      ))}
    </ul>
  )
}
