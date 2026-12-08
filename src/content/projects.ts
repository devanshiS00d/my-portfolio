// One object per project. The "type" describes the shape every object must have,
// so VS Code warns you if you forget a field or misspell one.
export type Project = {
  slug: string // used in the URL: /projects/<slug>
  title: string
  client: string
  category: string
  year: string
  month: number // 1 = jan … 12 = dec
  palette: 'coral' | 'blue' | 'lime' | 'ink' | 'violet' | 'sky' | 'orange' | 'silver'
  image?: string // a file in /public, e.g. '/projects/foo.jpg'
  intro?: string
  summary?: string
  role?: string
  tools?: string
}
export const projects: Project[] = [
  { slug: 'project-one', title: 'project one', client: 'client', category: 'design', year: '2026', month: 3, palette: 'coral',
    intro: 'a one-line hook that says what this project is.',
    summary: 'a few more sentences about the problem, what you did and what came out of it. this part shows in grey.',
    role: 'design, research, front-end',
    tools: 'figma, next.js, python',
    image: '/projects/project-one.jpg',},
  { slug: 'project-two', title: 'project two', client: 'client', category: 'research', year: '2026', month: 3, palette: 'blue' },
  { slug: 'project-three', title: 'project three', client: 'client', category: 'ml', year: '2025', month: 10, palette: 'lime' },
  { slug: 'project-four', title: 'project four', client: 'client', category: 'hci', year: '2025', month: 10, palette: 'ink' },
  { slug: 'project-five', title: 'project five', client: 'client', category: 'design', year: '2025', month: 10, palette: 'violet' },
  { slug: 'project-six', title: 'project six', client: 'client', category: 'web', year: '2025', month: 4, palette: 'sky' },
  { slug: 'project-seven', title: 'project seven', client: 'client', category: 'design', year: '2024', month: 11, palette: 'orange' },
  { slug: 'project-eight', title: 'project eight', client: 'client', category: 'research', year: '2024', month: 6, palette: 'silver' },
]


// finds the project whose slug matches, or undefined if there isn't one
export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
