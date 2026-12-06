// One object per project. The "type" describes the shape every object must have,
// so VS Code warns you if you forget a field or misspell one.
export type Project = {
  slug: string // used in the URL: /projects/<slug>
  title: string
  client: string
  category: string
  year: string
  palette: 'coral' | 'blue' | 'lime' | 'ink' | 'violet' | 'sky' | 'orange' | 'silver'
  image?: string // the ? means optional. A file in /public, e.g. '/projects/foo.jpg'
}

export const projects: Project[] = [
  { slug: 'project-one', title: 'project one', client: 'client', category: 'design', year: '2026', palette: 'coral' },
  { slug: 'project-two', title: 'project two', client: 'client', category: 'research', year: '2026', palette: 'blue' },
  { slug: 'project-three', title: 'project three', client: 'client', category: 'ml', year: '2025', palette: 'lime' },
  { slug: 'project-four', title: 'project four', client: 'client', category: 'hci', year: '2025', palette: 'ink' },
  { slug: 'project-five', title: 'project five', client: 'client', category: 'design', year: '2025', palette: 'violet' },
  { slug: 'project-six', title: 'project six', client: 'client', category: 'web', year: '2024', palette: 'sky' },
  { slug: 'project-seven', title: 'project seven', client: 'client', category: 'design', year: '2024', palette: 'orange' },
  { slug: 'project-eight', title: 'project eight', client: 'client', category: 'research', year: '2024', palette: 'silver' },
]