export type CacheStatus = 'HIT' | 'MISS' | 'DYNAMIC'

export type CacheEntry = {
  name: string
  cacheLife: string
  tags: string[]
  simulatedLatencyMs: number
  /** Server-side Date.now() when the component body last executed (i.e. cache MISS). */
  renderedAt: number
}

export type CacheMetadataResponse = {
  entries: CacheEntry[]
  /** Server-side Date.now() at the time the /api/cache-metadata request is handled. */
  serverNow: number
}
