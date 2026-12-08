import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DotMenu } from '@/components/DotMenu'
import { Footer } from '@/components/Footer'
import { getProject, projects } from '@/content/projects'
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
import { CaseStudy } from '@/content/CaseStudy'
// Next gives every [slug] page its slug through "params"
type Props = { params: Promise<{ slug: string }> }

// Builds a page at /projects/<slug> for every project ahead of time.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

// The browser tab title
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  return { title: project ? `${project.title} — devanshi sood` : 'not found' }
}

/** One label + value row in the details list */
function Detail({ label, value }: { label: string; value?: string }) {
  if (!value) return null // skip rows you haven't filled in
  return (
    <>
      <dt className="text-black/45">{label}:</dt>
      <dd>{value}</dd>
    </>
  )
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound() // shows the 404 page for slugs that don't exist

  // no gallery yet? show 3 empty panels so you can see the layout
  const gallery =
    'gallery' in project && Array.isArray(project.gallery)
      ? project.gallery.filter((src): src is string => typeof src === 'string')
      : []
  const panels: (string | null)[] = gallery.length ? gallery : [null, null, null]
  const others = projects.filter((p) => p.slug !== project.slug)

  return (
    <main className="min-h-svh bg-white text-black">
      <DotMenu />

      <div className="grid gap-12 px-6 pt-8 md:grid-cols-2 md:gap-6 md:px-9 md:pt-9">
        {/* LEFT: stays put while the images scroll */}
        <aside className="md:sticky md:top-9 md:self-start">
          <Link className="text-xs text-black/45 hover:text-black" href="/works">
            ← works
          </Link>

          <h1 className="mt-12 text-[clamp(2rem,4vw,3.6rem)] leading-[1.05] font-normal tracking-[-0.03em]">
            {project.title}
          </h1>

          <p className="mt-6 max-w-[44ch] text-lg leading-snug">
            {project.intro ?? 'add an intro in projects.ts.'}{' '}
            <span className="text-black/40">{project.summary}</span>
          </p>

          <dl className="mt-12 grid max-w-md grid-cols-[auto_1fr] gap-x-8 gap-y-2 border-t border-black/15 pt-4 text-sm">
            <Detail label="client" value={project.client} />
            <Detail label="category" value={project.category} />
            <Detail label="timeline" value={project.period ?? `${MONTHS[project.month - 1]} ${project.year}`} />
            <Detail label="role" value={project.role} />
            <Detail label="stack" value={project.tools} />
            {project.extraDetails?.map((row) => <Detail key={row.label} label={row.label} value={row.value} />)}
          </dl>
          {project.links && project.links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-6 text-sm">
            {project.links.map((link) => (
              <li key={link.url}>
                <a className="underline-offset-4 hover:underline" href={link.url} rel="noreferrer" target="_blank">
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        )}

        {project.caseStudy && (
          <nav aria-label="Contents" className="mt-12 hidden text-sm md:block">
            <p className="mb-2 text-xs text-black/45">contents:</p>
            <ol className="columns-2 gap-6">
              {project.caseStudy.map((section, i) => {
                const number = String(i + 1).padStart(2, '0')
                return (
                  <li className="py-0.5" key={section.title}>
                    <a className="text-black/50 hover:text-black" href={`#section-${number}`}>
                      <span className="text-black/30 tabular-nums">{number}</span> {section.title}
                    </a>
                  </li>
                )
              })}
            </ol>
          </nav>
        )} 
        </aside>

        {/* RIGHT: black image panels */}
        <div className="flex flex-col gap-2">
          {panels.map((src, i) => (
            <figure className="flex aspect-[4/3] items-center justify-center bg-black p-[8%]" key={i}>
              {src ? (
                <div className="relative size-full">
                  <Image
                    alt={`${project.title}, image ${i + 1}`}
                    className="object-contain"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    src={src}
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] w-3/4 bg-[#e8e6df]" />
              )}
            </figure>
          ))}
        </div>
      </div>
      {project.caseStudy && <CaseStudy sections={project.caseStudy} />}
      
      {/* MORE WORKS: swipe sideways, snaps to each tile */}
      <section className="mt-28 px-6 md:px-9">
        <p className="mb-4 text-xs text-black/45">more works:</p>
        <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-4">
          {others.map((other) => (
            <Link
              className="group w-[70vw] shrink-0 snap-start md:w-[26vw]"
              href={`/projects/${other.slug}`}
              key={other.slug}
            >
              <div className="flex aspect-[4/3] items-center justify-center bg-black">
                <div className="aspect-[4/3] w-1/2 bg-[#e8e6df] transition-transform duration-300 group-hover:scale-105" />
              </div>
              <p className="mt-2 flex justify-between text-sm">
                <span>{other.title}</span>
                <span className="text-black/40">{other.year}</span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}