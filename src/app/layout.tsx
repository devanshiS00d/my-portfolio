import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import './globals.css'

// next/font downloads DM Sans at build time and hosts it with your site
const dmSans = DM_Sans({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'devanshi sood',
  description: 'designer & developer',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dmSans.className} bg-white text-black antialiased lowercase`}>
        {children}
      </body>
    </html>
  )
}