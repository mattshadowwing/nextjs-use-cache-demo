'use client'

import { useEffect, useState } from 'react'
import type { CacheEntry, CacheMetadataResponse, CacheStatus } from '@/lib/cache-inspector/types'

const HIT_THRESHOLD_MS = 5_000

function getStatus(entry: CacheEntry, serverNow: number): CacheStatus {
  if (serverNow - entry.renderedAt < HIT_THRESHOLD_MS) return 'MISS'
  return 'HIT'
}

const statusColors: Record<CacheStatus, string> = {
  HIT: 'bg-emerald-900 text-emerald-300',
  MISS: 'bg-amber-900 text-amber-300',
  DYNAMIC: 'bg-sky-900 text-sky-300',
}

function StatusBadge({ status }: { status: CacheStatus }) {
  return (
    <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${statusColors[status]}`}>
      {status}
    </span>
  )
}

export function CacheInspector() {
  const [open, setOpen] = useState(false)
  const [data, setData] = useState<CacheMetadataResponse | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const res = await fetch('/api/cache-metadata', { cache: 'no-store' })
        if (res.ok && !cancelled) setData(await res.json())
      } catch {
        // silently ignore network errors in the inspector
      }
    }

    void load()
    const id = setInterval(() => void load(), 2_000)
    return () => {
      cancelled = true
      clearInterval(id)
    }
  }, [])

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'C') {
        setOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const entries =
    data?.entries.map((e) => ({
      ...e,
      status: getStatus(e, data.serverNow),
    })) ?? []

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 rounded-lg border border-zinc-700 bg-zinc-900 text-white shadow-2xl">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-white"
      >
        <span>Cache Inspector</span>
        <span className="flex items-center gap-2">
          <kbd className="rounded bg-zinc-800 px-1 py-0.5 font-mono text-[9px] text-zinc-500">
            ⌘⇧C
          </kbd>
          {open ? '▾' : '▸'}
        </span>
      </button>

      {open && (
        <div className="max-h-[60vh] overflow-y-auto border-t border-zinc-700">
          {entries.length === 0 ? (
            <p className="px-4 py-3 text-xs text-zinc-500">
              No cache activity yet. Components served from static prerender or build cache.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-800">
              {entries.map((e) => (
                <li key={e.name} className="px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">{e.name}</span>
                    <StatusBadge status={e.status} />
                  </div>
                  <div className="mt-1.5 space-y-0.5 text-[10px] text-zinc-400">
                    <p>
                      <span className="text-zinc-500">life:</span> {e.cacheLife}
                    </p>
                    {e.tags.length > 0 && (
                      <p>
                        <span className="text-zinc-500">tags:</span>{' '}
                        {e.tags.join(', ')}
                      </p>
                    )}
                    <p>
                      <span className="text-zinc-500">latency:</span>{' '}
                      {e.simulatedLatencyMs}ms (simulated)
                    </p>
                    <p>
                      <span className="text-zinc-500">rendered:</span>{' '}
                      {new Date(e.renderedAt).toLocaleTimeString()}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className="border-t border-zinc-800 px-4 py-2">
            <p className="text-[9px] text-zinc-600">
              MISS = rendered {'<'}5s ago · HIT = served from cache
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
