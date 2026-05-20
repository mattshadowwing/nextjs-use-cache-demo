import { connection } from 'next/server'
import { readAllCacheMetadata } from '@/lib/cache-inspector/metadata'

// Force this route to run at request time so it reads the live module-level store,
// not a prerendered snapshot from build time.
export async function GET() {
  await connection()
  return Response.json(readAllCacheMetadata())
}
