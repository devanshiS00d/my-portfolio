import Image from 'next/image'
import type { Block, Section } from '@/content/case-study'

/** Draws one block. The switch picks the right HTML for each block type. */
function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return (
        <p className="max-w-[62ch] text-lg leading-snug">
          {block.lead && <span>{block.lead} </span>}
          {block.text && <span className="text-black/50">{block.text}</span>}
        </p>
      )

    case 'subheading':
      return <h3 className="pt-4 text-xs text-black/45 lowercase">{block.text}:</h3>

    case 'list':
      return (
        <ul className="max-w-[62ch] border-t border-black/15">
          {block.items.map((item, i) => (
            <li className="grid grid-cols-[2.5rem_1fr] border-b border-black/15 py-3" key={i}>
              <span className="text-sm text-black/35 tabular-nums">
                {block.numbered ? String(i + 1).padStart(2, '0') : '—'}
              </span>
              <span>
                {item.title && <span>{item.title} </span>}
                <span className="text-black/50">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      )

    case 'table':
      return (
        // wide tables scroll sideways on phones instead of squashing
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-black/15 text-black/45">
                {block.columns.map((column) => (
                  <th className="py-2 pr-6 font-normal" key={column}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr className="border-b border-black/15 align-top" key={r}>
                  {row.map((cell, c) => (
                    <td className={`py-3 pr-6 ${c === 0 ? '' : 'text-black/55'}`} key={c}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'stats':
      return (
        <dl className="grid grid-cols-2 gap-px border border-black/15 bg-black/15 md:grid-cols-4">
          {block.items.map((item) => (
            // flex-col-reverse: the number (dd) shows above its label (dt)
            <div className="flex flex-col-reverse gap-1 bg-white p-4" key={item.label}>
              <dt className="text-sm text-black/50">{item.label}</dt>
              <dd className="text-[clamp(1.8rem,3vw,2.6rem)] leading-none tracking-[-0.03em]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      )

    case 'figure':
      return (
        <figure>
          {block.src ? (
            <Image
              alt={block.caption ?? block.label}
              className="h-auto w-full border border-black/15"
              height={1000}
              sizes="(min-width: 768px) 66vw, 100vw"
              src={block.src}
              unoptimized={block.src.endsWith('.svg')}
              width={1600}
            />
          ) : (
            // no image yet: a dashed box that says which diagram goes here
            <div className="flex aspect-[16/9] items-center justify-center border border-dashed border-black/30 text-sm text-black/40">
              {block.label}
            </div>
          )}
          <figcaption className="mt-2 max-w-[62ch] text-xs text-black/45">
            {block.label}
            {block.caption && <span className="text-black/35"> — {block.caption}</span>}
          </figcaption>
        </figure>
      )

    case 'callout':
      return (
        <p className="max-w-[40ch] border-l-2 border-orange-500 pl-4 text-[clamp(1.3rem,2.2vw,1.8rem)] leading-tight tracking-[-0.02em]">
          {block.text}
        </p>
      )
  }
}

/** All sections: the title sticks on the left while its content scrolls on the right. */
export function CaseStudy({ sections }: { sections: Section[] }) {
  return (
    // normal-case undoes the site-wide lowercase, so NPV, ISO 59020, Q1 etc. stay readable
    <div className="mt-28 normal-case">
      {sections.map((section, i) => {
        const number = String(i + 1).padStart(2, '0')
        return (
          <section
            className="grid scroll-mt-6 gap-6 border-t border-black/15 px-6 py-14 md:grid-cols-[1fr_2fr] md:px-9"
            id={`section-${number}`}
            key={section.title}
          >
            <h2 className="text-[clamp(1.4rem,2.4vw,2rem)] leading-tight font-normal tracking-[-0.02em] lowercase md:sticky md:top-9 md:self-start">
              <span className="block text-xs text-black/40 tabular-nums">{number}</span>
              {section.title}
            </h2>
            <div className="flex flex-col gap-8">
              {section.blocks.map((block, j) => (
                <BlockView block={block} key={j} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
