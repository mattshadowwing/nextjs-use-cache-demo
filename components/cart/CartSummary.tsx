/**
 * RENDERING DECISION
 * Strategy:   No cache — derived from user-specific cart data
 * Reason:     Same as CartItemList — totals are per-user and must reflect current cart state.
 */

function formatPrice(p: number) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(p)
}

export function CartSummary() {
  const subtotal = 499 + 238 // 1× red chair (sale) + 2× merino throw (sale)
  const shipping = 0
  const total = subtotal + shipping

  return (
    <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-6">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
        Order summary
      </h2>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-zinc-600">Subtotal</dt>
          <dd className="font-medium text-zinc-900">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-zinc-600">Shipping</dt>
          <dd className="font-medium text-emerald-600">Free</dd>
        </div>
        <div className="flex justify-between border-t border-zinc-200 pt-2">
          <dt className="font-semibold text-zinc-900">Total</dt>
          <dd className="font-bold text-zinc-900">{formatPrice(total)}</dd>
        </div>
      </dl>
    </div>
  )
}
