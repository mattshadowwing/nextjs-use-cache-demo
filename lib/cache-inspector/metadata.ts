import type { CacheEntry } from './types'

// Module-level store — intentionally global. Persists within a Node.js server
// process across requests. Not suitable for serverless (each invocation is isolated).
// This is a demo tool, not production code.
const store = new Map<string, CacheEntry>()

/**
 * Call this at the top of every `use cache` function body.
 * On a cache HIT the function body doesn't execute, so this never runs —
 * the Map keeps the stale timestamp, which the inspector uses as the HIT signal.
 */
export function writeCacheMetadata(
  name: string,
  config: { cacheLife: string; tags: string[]; simulatedLatencyMs: number }
): void {
  store.set(name, { name, ...config, renderedAt: Date.now() })
}

export function readAllCacheMetadata(): { entries: CacheEntry[]; serverNow: number } {
  return {
    entries: Array.from(store.values()).sort((a, b) => a.name.localeCompare(b.name)),
    serverNow: Date.now(),
  }
}
