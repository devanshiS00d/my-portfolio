import { connection } from 'next/server'
import { Suspense } from 'react'

const links = [
  { label: 'email', url: 'mailto:you@example.com' },
  { label: 'linkedin', url: 'https://www.linkedin.com/in/your-name' },
  { label: 'github', url: 'https://github.com/devanshiS00d' },
]

async function CurrentYear() {
  await connection()
  return new Date().getFullYear()
}

export function Footer() {
  return (
    // 1 column on phones; 3 columns (narrow, wide, auto) on bigger screens
    <footer className="grid grid-cols-1 gap-3 px-6 py-8 text-sm md:grid-cols-[1fr_2fr_auto] md:px-9">
      <p>
        <Suspense fallback={<span aria-hidden="true">...</span>}>
          <CurrentYear />
        </Suspense>{' '}
        | devanshi sood
      </p>
      <p className="text-black/50">design, technology and research.</p>
      <ul className="flex flex-wrap gap-6">
        {links.map((link) => (
          <li key={link.label}>
            <a className="hover:opacity-60" href={link.url} target="_blank" rel="noreferrer">
              {link.label} ↗
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}