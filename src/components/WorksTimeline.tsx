'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Project } from '@/content/projects'

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

// slightly different widths so a stack looks hand-placed, like the inspo
const WIDTHS = ['100%', '96%', '92%', '100%']

export function WorksTimeline({ projects }: { projects: Project[] }) {
  // the month your mouse is over (as a number, see "slot" below), or null
  const [active, setActive] = useState<number | null>(null)

  const years = projects.map((p) => Number(p.year))
  const firstYear = Math.min(...years)
  const lastYear = Math.max(...years)

  // every month of every year, numbered 0, 1, 2 … (jan of firstYear = 0)
  const total = (lastYear - firstYear + 1) * 12
  const months = Array.from({ length: total }, (_, i) => i)

  // which slot a project falls in
  const slot = (p: Project) => (Number(p.year) - firstYear) * 12 + (p.month - 1)
  const inMonth = (i: number) => projects.filter((p) => slot(p) === i)

  // the centre of month i, as a % of the track's width
  const x = (i: number) => `${((i + 0.5) / total) * 100}%`

  return (
    <section
      aria-label="Projects by month"
      className="absolute inset-x-0 top-[clamp(76px,7.7vw,118px)] bottom-0 overflow-x-auto px-[clamp(22px,3.7vw,58px)]"
      onMouseLeave={() => setActive(null)}
    >
      {/* the track: at least 26px per month, otherwise it scrolls sideways */}
      <div className="relative flex h-full flex-col" style={{ minWidth: total * 26 }}>
        {/* 1. stacks of boxes */}
        <div className="relative flex-1">
          {months.map((i) => {
            const items = inMonth(i)
            if (items.length === 0) return null // empty month: no stack

            return (
              <div
                className="absolute top-0 flex w-[clamp(100px,11vw,180px)] -translate-x-1/2 flex-col items-center"
                key={i}
                onMouseEnter={() => setActive(i)}
                style={{ left: x(i) }}
              >
                {items.map((project, n) => (
                  <Link
                    aria-label={project.title}
                    className="relative -mt-[42%] block aspect-[4/3] border border-black bg-[#e8e6df] transition-transform duration-200 first:mt-0 hover:z-50 hover:-translate-y-2"
                    href={`/projects/${project.slug}`}
                    key={project.slug}
                    style={{ width: WIDTHS[n % WIDTHS.length], zIndex: n }}
                  />
                ))}
              </div>
            )
          })}
        </div>

        {/* 2. dots: one per month, bigger when there are more projects */}
        <div className="relative h-16 shrink-0">
          {months.map((i) => {
            const count = inMonth(i).length
            const size = count === 0 ? 4 : Math.min(5 + count * 12, 25)
            return (
              <span
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
                key={i}
                style={{ left: x(i), width: size, height: size }}
              />
            )
          })}
          {/* invisible strips over the dots so hovering anywhere near a month works */}
          {months.map((i) => (
            <span
              className="absolute inset-y-0 -translate-x-1/2"
              key={`hover-${i}`}
              onMouseEnter={() => setActive(i)}
              style={{ left: x(i), width: `${100 / total}%` }}
            />
          ))}
        </div>

        {/* 3. year labels, at each january */}
        <div className="relative h-6 shrink-0 text-[11px] text-white/70">
          {months
            .filter((i) => i % 12 === 0)
            .map((i) => (
              <span className="absolute -translate-x-1/2" key={i} style={{ left: x(i) }}>
                {firstYear + i / 12}
              </span>
            ))}
        </div>

        {/* 4. the orange marker under the hovered month */}
        <div className="relative h-14 shrink-0">
          {active !== null && (
            <div className="absolute inset-y-0" style={{ left: x(active) }}>
              <span className="block h-full w-0.5 -translate-x-1/2 bg-orange-500" />
              <span className="absolute top-1 left-2 text-[11px] whitespace-nowrap">
                {MONTHS[active % 12]} {firstYear + Math.floor(active / 12)}
                {inMonth(active).length > 0 && (
                  <span className="text-white/50">
                    {' — '}
                    {inMonth(active).map((p) => p.title).join(', ')}
                  </span>
                )}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}