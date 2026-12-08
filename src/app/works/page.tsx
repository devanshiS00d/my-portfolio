import type { Metadata } from 'next'
import { DotMenu } from '@/components/DotMenu'
import { WorksOrbit } from '@/components/WorkOrbit'
import { projects } from '@/content/projects'
import './work.css'

export const metadata: Metadata = {
  title: 'works — devanshi sood',
}

export default function WorksPage() {
  return (
    <>
      <DotMenu />
      <WorksOrbit projects={projects} />
    </>
  )
}