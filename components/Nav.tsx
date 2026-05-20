import Link from 'next/link'

export function Nav() {
  return (
    <nav className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-lg font-bold tracking-tight text-zinc-900">
          ShopDemo
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-zinc-600">
          <Link href="/products" className="transition-colors hover:text-zinc-900">
            Products
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-1.5 transition-colors hover:text-zinc-900"
          >
            Cart
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-bold text-white">
              2
            </span>
          </Link>
        </div>
      </div>
    </nav>
  )
}
