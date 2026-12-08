
import type { Project } from '@/content/projects'
import Image from 'next/image'

export function Artwork({ project, number }: { project: Project; number: number }) {
  // Real image if there is one...
  if (project.image) {
    return (
      <div className="artwork artwork--image">
        <Image alt={project.title} fill sizes="(max-width: 700px) 20vw, 12vw" src={project.image} />
      </div>
    )
  }

  // ...otherwise the coloured placeholder
  return (
    <div className={`artwork artwork--${project.palette}`}>
      <span className="artwork__number">{String(number + 1).padStart(2, '0')}</span>
      <span className="artwork__shape artwork__shape--one" />
      <span className="artwork__shape artwork__shape--two" />
      <span className="artwork__shape artwork__shape--three" />
      <span className="artwork__word">{project.category}</span>
    </div>
  )
}