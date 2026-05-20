/**
 * RENDERING DECISION
 * Strategy:   use cache — days
 * Reason:     Static trust signals. No data dependency. Changes only on deliberate content update.
 * Tags:       (none)
 * Latency:    0ms
 */

import { cacheLife } from 'next/cache'
import { CacheBadge } from '@/components/CacheBadge'

const usps = [
  {
    icon: '✦',
    title: 'Lifetime guarantee',
    body: 'Every piece is built to last. If it fails within its expected lifespan, we fix or replace it.',
  },
  {
    icon: '◈',
    title: 'Sustainably sourced',
    body: 'Timber from certified forests. Fabrics from mills with verified labour standards.',
  },
  {
    icon: '⬡',
    title: 'Free UK delivery',
    body: 'Standard 5–7 day delivery at no charge. White-glove service available on larger items.',
  },
  {
    icon: '↺',
    title: '60-day returns',
    body: 'Changed your mind? Return any item within 60 days, no questions asked.',
  },
]

export async function USPStrip() {
  'use cache'
  cacheLife('days')

  return (
    <section className="relative border-t border-zinc-100 bg-zinc-50 px-4 py-16 sm:px-6">
      <CacheBadge name="USPStrip" cacheLife="days" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {usps.map((usp) => (
            <div key={usp.title}>
              <div className="mb-3 text-2xl text-zinc-400">{usp.icon}</div>
              <h3 className="text-sm font-semibold text-zinc-900">{usp.title}</h3>
              <p className="mt-1 text-sm text-zinc-500">{usp.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
