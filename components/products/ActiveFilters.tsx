/**
 * RENDERING DECISION
 * Strategy:   No cache — driven by URL search params (request-time data)
 * Reason:     This component reflects the current URL state, which is per-request by definition.
 *             There is no shared value to cache. The product grid above it stays cached
 *             regardless of which filters are active.
 */

import Link from 'next/link'

export function ActiveFilters({ category }: { category?: string }) {
  if (!category) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-zinc-500">Filtered by:</span>
      <span className="flex items-center gap-1.5 rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-white">
        {category}
        <Link href="/products" className="ml-0.5 opacity-60 hover:opacity-100" aria-label="Remove filter">
          ×
        </Link>
      </span>
    </div>
  )
}
