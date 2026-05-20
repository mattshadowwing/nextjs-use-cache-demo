/**
 * Server-rendered badge that labels each cached component with its TTL and tags.
 * Positioned absolutely inside the component's root element (which must be `relative`).
 * Visible in development, or when NEXT_PUBLIC_SHOW_CACHE_INSPECTOR=true.
 */

const lifeStyle: Record<string, string> = {
  days:    'bg-blue-950 border-blue-700 text-blue-300',
  hours:   'bg-emerald-950 border-emerald-700 text-emerald-300',
  minutes: 'bg-amber-950 border-amber-700 text-amber-300',
  seconds: 'bg-red-950 border-red-700 text-red-300',
  dynamic: 'bg-sky-950 border-sky-700 text-sky-300',
}

type Props = {
  name: string
  cacheLife: string
  tags?: string[]
}

export function CacheBadge({ name, cacheLife, tags = [] }: Props) {
  const show =
    process.env.NODE_ENV === 'development' ||
    process.env.NEXT_PUBLIC_SHOW_CACHE_INSPECTOR === 'true'

  if (!show) return null

  const ttlCls = lifeStyle[cacheLife] ?? 'bg-zinc-900 border-zinc-600 text-zinc-300'

  return (
    <div className="absolute right-2 top-2 z-20 flex flex-wrap items-start gap-1 pointer-events-none">
      <span
        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-tight ${ttlCls}`}
      >
        {name} · {cacheLife}
      </span>
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded border border-violet-700 bg-violet-950 px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-tight text-violet-300"
        >
          #{tag}
        </span>
      ))}
    </div>
  )
}

/** Use on components with no cache directive to mark them as always-dynamic. */
export function DynamicBadge({ name }: { name: string }) {
  const show =
    process.env.NODE_ENV === 'development' ||
    process.env.NEXT_PUBLIC_SHOW_CACHE_INSPECTOR === 'true'

  if (!show) return null

  return (
    <div className="absolute right-2 top-2 z-20 pointer-events-none">
      <span className="rounded border border-sky-700 bg-sky-950 px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-tight text-sky-300">
        {name} · dynamic
      </span>
    </div>
  )
}
