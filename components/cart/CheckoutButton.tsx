'use client'

/**
 * RENDERING DECISION
 * Strategy:   Client component — interactive checkout flow
 * Reason:     Checkout requires user interaction (click, loading state, navigation).
 *             Must be a Client Component. There is no server-side data to cache here.
 */

export function CheckoutButton() {
  return (
    <button
      onClick={() => alert('Checkout flow would start here.')}
      className="mt-4 w-full rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
    >
      Proceed to checkout
    </button>
  )
}
