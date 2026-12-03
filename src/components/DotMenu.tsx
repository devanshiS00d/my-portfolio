import Link from 'next/link'

// The round dot in the top-right corner. Click it to open the menu.
// Uses <details> again, so it needs no JavaScript.
export function DotMenu() {
  return (
    <details className="group fixed top-6 right-6 z-50 md:top-9 md:right-9">
      <summary
        aria-label="Open menu"
        className="block size-6 cursor-pointer list-none rounded-full bg-black ring-2 ring-white transition-transform duration-300 group-open:scale-75 hover:scale-125 [&::-webkit-details-marker]:hidden"
      />
      <nav className="absolute top-9 right-0 flex min-w-40 flex-col gap-1 rounded-2xl bg-black px-5 py-4 text-sm text-white">
        {/* <Link> is Next.js's <a>: it switches pages without a full reload */}
        <Link className="py-1 hover:opacity-60" href="/">index</Link>
        <Link className="py-1 hover:opacity-60" href="/about">about</Link>
      </nav>
    </details>
  )
}