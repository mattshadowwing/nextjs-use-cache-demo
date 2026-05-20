/**
 * RENDERING DECISION
 * Strategy:   use cache — minutes
 * Reason:     Promo content changes frequently (several times a day via CMS).
 *             Stale-within-a-minute is acceptable; instant for all visitors until next revalidation.
 * Tags:       promos — invalidated by "Trigger promo update" Server Action
 * Latency:    150ms (simulated CMS fetch)
 */

import { cacheLife, cacheTag } from 'next/cache'
import { CacheBadge } from '@/components/CacheBadge'
import { getActivePromo } from '@/lib/mock-data/promos'
import Link from 'next/link'

const accentClasses: Record<string, string> = {
  amber: 'bg-amber-50 border-amber-200 text-amber-900',
  orange: 'bg-orange-50 border-orange-200 text-orange-900',
  teal: 'bg-teal-50 border-teal-200 text-teal-900',
}

const badgeClasses: Record<string, string> = {
  amber: 'bg-amber-200 text-amber-800',
  orange: 'bg-orange-200 text-orange-800',
  teal: 'bg-teal-200 text-teal-800',
}

const ctaClasses: Record<string, string> = {
  amber: 'bg-amber-900 text-white hover:bg-amber-800',
  orange: 'bg-orange-900 text-white hover:bg-orange-800',
  teal: 'bg-teal-900 text-white hover:bg-teal-800',
}

export async function PromoBanner() {
  'use cache'
  cacheLife('minutes')
  cacheTag('promos')

  const promo = await getActivePromo()
  const accent = promo.accentColor

  return (
    <section
      className={`relative border-b px-4 py-5 sm:px-6 ${accentClasses[accent] ?? 'bg-zinc-50 border-zinc-200 text-zinc-900'}`}
    >
      <CacheBadge name="PromoBanner" cacheLife="minutes" tags={['promos']} />
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeClasses[accent] ?? 'bg-zinc-200 text-zinc-700'}`}
          >
            {promo.badge}
          </span>
          <div>
            <p className="font-semibold">{promo.headline}</p>
            <p className="text-sm opacity-75">{promo.subtext}</p>
          </div>
        </div>
        <Link
          href={promo.ctaHref}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${ctaClasses[accent] ?? 'bg-zinc-900 text-white hover:bg-zinc-700'}`}
        >
          {promo.cta} →
        </Link>
      </div>
    </section>
  )
}
