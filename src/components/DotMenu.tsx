'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { GlitchText } from './GlitchText'

const pages = [
  { href: '/', label: 'index' },
  { href: '/works', label: 'works' },
  { href: '/about', label: 'about' },
]

const extras = [
  { href: 'https://github.com/devanshiS00d', label: 'github' },
  { href: 'https://www.linkedin.com/in/your-name', label: 'linkedin' },
]

export function DotMenu() {
  const [open, setOpen] = useState(false)

  // While open: Escape closes it, and the page behind can't scroll.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      {/* The dot. mix-blend-difference makes it black on white pages and white on black ones. */}
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="fixed top-6 right-6 z-50 size-6 rounded-full bg-white mix-blend-difference transition-transform duration-300 hover:scale-125 md:top-9 md:right-9"
      />

      {/* The overlay. Always in the page, just invisible and unclickable when closed. */}
      <div
        className={`fixed inset-0 z-40 grid grid-rows-[auto_1fr] bg-black p-6 text-white transition-opacity duration-300 md:grid-cols-2 md:grid-rows-1 md:p-9 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Left: small info block */}
        <div className="text-sm leading-6">
          <p>devanshi sood:</p>
          <p>designer &amp; developer</p>
          <p>
            contact: <a className="hover:opacity-60" href="mailto:devanshi5sood@gmail.com">devanshi5sood@gmail.com</a>
          </p>
          <p className="mt-6 text-white/50">© {new Date().getFullYear()}</p>
        </div>

        {/* Right: big links, then small grey ones */}
        <nav className="flex flex-col items-end justify-center gap-1 text-right">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              onClick={() => setOpen(false)} // close after choosing a page
              className="text-[clamp(2.5rem,4vw,3.5rem)] leading-tight"
            >
              <GlitchText>{page.label}</GlitchText>
            </Link>
          ))}
          {extras.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-white/50 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}