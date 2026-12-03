//import Link from 'next/link'
import { Footer } from '@/components/Footer'
import { DotMenu } from '../../components/DotMenu'

/* ─────────────────────────────────────────────
   CONTENT
   All your text lives here, separate from the layout.
   To change what the page says, edit only this part.
   ───────────────────────────────────────────── */

// The big intro. highlight: true = black, false = grey.
const intro = [
  { text: 'devanshi sood is a designer and developer', highlight: true },
  { text: 'working across accessible, responsive and interactive design,', highlight: false },
  { text: 'machine learning and human computer interaction.', highlight: true },
  { text: 'currently studying at georgia tech.', highlight: false },
]

const columns = [
  {
    label: 'approach',
    lead: 'design that works for everyone.',
    body: 'i start with the people who will use it, then research, prototype and test until it feels obvious.',
  },
  {
    label: 'currently',
    lead: 'what i am focused on right now.',
    body: 'replace this with a course, a research topic, or the kind of role you are looking for.',
  },
]

const practices = [
  { title: 'interaction design', description: 'one line about what this means for you.' },
  { title: 'accessible design', description: 'one line about what this means for you.' },
  { title: 'machine learning', description: 'one line about what this means for you.' },
  { title: 'human computer interaction', description: 'one line about what this means for you.' },
  { title: 'software for sustainability', description: 'one line about what this means for you.' },
]

const experience = [
  { group: 'education', name: 'georgia tech', place: 'atlanta', description: 'your degree and focus.' },
  { group: 'work', name: 'company name', place: 'city', description: 'your role, one line.' },
  { group: 'work', name: 'another company', place: 'city', description: 'your role, one line.' },
  { group: 'research', name: 'lab or project', place: 'city', description: 'what you worked on.' },
]

/* ─────────────────────────────────────────────
   SMALL COMPONENTS
   A component is a function that returns JSX.
   You use it like an HTML tag: <Label>about</Label>
   ───────────────────────────────────────────── */

// `children` = whatever you put between <Label> and </Label>
function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-xs text-black/45">{children}:</p>
}

// Props are like HTML attributes, but for your own components.
function TextColumn({ label, lead, body }: { label: string; lead: string; body: string }) {
  return (
    <div>
      <Label>{label}</Label>
      <p className="max-w-[48ch] text-lg leading-snug">
        {lead} <span className="text-black/40">{body}</span>
      </p>
    </div>
  )
}

// <details> is built-in HTML that opens and closes on click, no JavaScript needed.
// `group` on the parent + `group-open:` on a child = "style this when the parent is open".
function PracticeItem({ title, description }: { title: string; description: string }) {
  return (
    <details className="group border-b border-black/20">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[clamp(1.5rem,2.8vw,2.4rem)] [&::-webkit-details-marker]:hidden">
        {title}
        {/* the + turns into an × when open */}
        <span className="text-2xl font-light text-black/50 transition-transform duration-300 group-open:rotate-45">
          +
        </span>
      </summary>
      <p className="max-w-[60ch] pb-6 text-black/55">{description}</p>
    </details>
  )
}

function ExperienceRow({
  group,
  name,
  place,
  description,
  showGroup,
}: {
  group: string
  name: string
  place: string
  description: string
  showGroup: boolean
}) {
  return (
    // 2 columns on phones, 4 on bigger screens
    <div className="grid grid-cols-[1fr_2fr] gap-x-4 border-b border-black/15 py-3 text-lg md:grid-cols-[1fr_2fr_auto_3fr] md:gap-x-6">
      <span className="text-black/40">{showGroup ? group : ''}</span>
      <span>{name}</span>
      <span className="hidden text-right text-black/40 md:block">{place}</span>
      <span className="col-span-2 truncate text-black/40 md:col-span-1">{description}</span>
    </div>
  )
}

/* ─────────────────────────────────────────────
   THE PAGE
   ───────────────────────────────────────────── */

export default function AboutPage() {
  return (
    <main className="min-h-svh bg-white text-black">
      <DotMenu />

      {/* 1 + 2. Label and two-tone intro */}
      <section className="flex min-h-[85svh] flex-col px-6 pt-8 md:px-9 md:pt-9">
        <Label>about</Label>
        <h1 className="max-w-[60ch] text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.25] font-normal tracking-[-0.02em]">
          {/* .map() turns each item of the array into a <span> */}
          {intro.map((piece) => (
            <span key={piece.text} className={piece.highlight ? 'text-black' : 'text-black/40'}>
              {piece.text}{' '}
            </span>
          ))}
        </h1>
      </section>

      {/* 3. Two columns: 1 column on phones, 2 from tablet size up */}
      <section className="grid gap-12 px-6 py-16 md:grid-cols-2 md:gap-6 md:px-9">
        {columns.map((column) => (
          <TextColumn key={column.label} {...column} />
        ))}
      </section>

      {/* 4. Practices: expandable list */}
      <section className="px-6 py-16 md:px-9">
        <h2 className="mb-6 text-[clamp(1.6rem,3vw,2.6rem)] font-normal text-black/40">
          practices:
        </h2>
        <div className="border-t border-black/20">
          {practices.map((practice) => (
            <PracticeItem key={practice.title} {...practice} />
          ))}
        </div>
      </section>

      {/* 5. Experience table */}
      <section className="px-6 py-16 md:px-9">
        <p className="mb-4 text-lg">experience:</p>
        <div className="border-t border-black/15">
          {experience.map((row, index) => (
            <ExperienceRow
              key={row.name}
              {...row}
              // only show "work" on the first work row, not every one
              showGroup={index === 0 || experience[index - 1].group !== row.group}
            />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}