'use client'

import Link from 'next/link'
import { useState } from 'react'
import { GlitchText } from './GlitchText'
import { Artwork } from './Artwork'
import { WorksTimeline } from './WorksTimeline'
import type { Project } from '@/content/projects'

type ViewMode = 'timeline' | 'grid'

export function WorksOrbit({ projects }: { projects: Project[] }) {
  // the page opens on the timeline; change to 'grid' if you prefer
  const [mode, setMode] = useState<ViewMode>('timeline')

  return (
    <main className={`portfolio works-page portfolio--${mode}`}>
      <header className="topbar">
        <p className="eyebrow">
          <GlitchText>selected works</GlitchText>
        </p>
        <nav aria-label="Project layout" className="view-switcher">
          {(['timeline', 'grid'] as const).map((view) => (
            <button
              className={mode === view ? 'is-active' : ''}
              key={view}
              onClick={() => setMode(view)}
              type="button"
            >
              <GlitchText>{view}</GlitchText>
            </button>
          ))}
        </nav>
      </header>

      {mode === 'timeline' ? (
        <WorksTimeline projects={projects} />
      ) : (
        <section aria-label="Selected projects" className="projects">
          <div className="project-field">
            {projects.map((project, index) => (
              <article className="project-card" key={project.slug}>
                <Artwork number={index} project={project} />
                <span className="project-card__caption">
                  <span>{project.title}</span>
                  <span>{project.client}</span>
                </span>
                <Link className="project-card__view" href={`/projects/${project.slug}`}>
                  view
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
    {mode === 'grid' && (
      <footer className="footer">
        <p>
          <GlitchText>hover to explore</GlitchText>
        </p>
        <p>{`01 — ${String(projects.length).padStart(2, '0')}`}</p>
      </footer>
    )}
    </main>
  )
}