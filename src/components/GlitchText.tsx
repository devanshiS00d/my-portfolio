'use client' 

import { useEffect, useRef, useState } from 'react'

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz#%&@*'

export function GlitchText({ children }: { children: string }) {
  const [text, setText] = useState(children)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  function scramble() {
    if (timer.current) clearInterval(timer.current)
    let tick = 0

    timer.current = setInterval(() => {
      tick += 1
      const settled = tick / 2 // one more letter settles every 2 ticks

      setText(
        children
          .split('')
          .map((char, i) =>
            char === ' ' || i < settled ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(''),
      )

      if (settled >= children.length && timer.current) clearInterval(timer.current)
    }, 35) 
// speed: lower = faster
  }

  // stop the timer if the component disappears mid-animation
  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current)
  }, [])

  return (
    <span onMouseEnter={scramble}>
      {/* screen readers read the real word, not the scrambled one */}
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{children}</span>
    </span>
  )
}