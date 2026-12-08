
import type { Section } from './case-study'
import { tokumaCaseStudy } from './case-studies/tokuma'
import { wildfireCaseStudy } from './case-studies/wildfire'
export type Project = {
  slug: string // used in the URL: /projects/<slug>
  title: string
  client: string
  category: string
  year: string
  month: number // 1 = jan … 12 = dec
  period?: string // overrides the date row, e.g. 'jan 2026 – present'
  links?: { label: string; url: string }[]
  caseStudy?: Section[]
  palette: 'coral' | 'blue' | 'lime' | 'ink' | 'violet' | 'sky' | 'orange' | 'silver'
  image?: string // a file in /public, e.g. '/projects/foo.jpg'
  intro?: string
  summary?: string
  role?: string
  tools?: string
  gallery?: (string | null)[] // array of file paths in /public, e.g. ['/projects/foo.jpg', '/projects/bar.jpg']
    extraDetails?: { label: string; value: string }[] // any extra rows: context, data, team…
}
export const projects: Project[] = [
  { 
    slug: 'campus-map', // the URL: /projects/campus-map, lowercase-with-hyphens
    title: 'campus map',
    client: 'university of xyz',
    category: 'accessible design',
    year: '2025',
    month: 10, // october
    palette: 'coral', // only used if there's no image
    image: '/projects/campus-map/cover.jpg',
    intro: 'an accessible wayfinding map for students with low vision.',
    summary:
      'i ran interviews with 12 students, prototyped in figma and tested three versions. the final map is now used at the main entrance.',
    role: 'research, interaction design',
    tools: 'figma, react',
    gallery: [
      '/projects/campus-map/1.jpg',
      '/projects/campus-map/2.jpg',
      '/projects/campus-map/3.jpg',
    ],
  },
    {
    slug: 'tokuma',
    title: 'tokuma',
    client: '[client]', // who it was for
    category: 'full-stack · data',
    year: '2026', // your START date: this is where it sits on the timeline
    month: 1,
    palette: 'lime',
    intro: 'making circularity data trustworthy.',
    summary: 'a circular-economy analytics platform: scoring engine, data pipeline and investor dashboards.',
    role: 'full-stack developer: platform, scoring engine, financial engine and data model',
    tools: 'next.js 14 · typescript · tailwind · recharts · supabase (postgres + rls) · vercel · node test runner',
    period: '[start date] – present (pilot dec 2026 – jan 2027)',
    // links: [
    //   { label: 'live demo', url: 'https://...' },
    //   { label: 'repo', url: 'https://github.com/...' },
    //   { label: 'video', url: 'https://...' },
    // ],
    // image: '/projects/tokuma/cover.jpg',
    // gallery: ['/projects/tokuma/dashboard.jpg', '/projects/tokuma/score.jpg', '/projects/tokuma/financial.jpg', '/projects/tokuma/qr.jpg'],
    caseStudy: tokumaCaseStudy,
  },
    {
    slug: 'wildfire-forecasting',
    title: 'forecasting wildfire danger',
    client: 'georgia tech',
    category: 'machine learning',
    year: '2025', // ← your term's year (where it sits on the timeline)
    month: 9, // ← month the course started
    palette: 'orange',
    intro: 'forecasting wildfire danger with transformers.',
    summary: 'multi-month burn index forecasts for 300 u.s. weather stations.',
    role: 'sole developer: data pipeline, feature engineering, model design, evaluation',
    tools: 'python · pandas · numpy · scikit-learn · tensorflow/keras · matplotlib · google colab (gpu)',
    extraDetails: [
      { label: 'context', value: 'course project, eas 8803 [term/year]' },
      { label: 'data', value: '21 years of monthly station data (2000–2020), adapted from [paper]' },
    ],
    // links: [
    //   { label: 'notebook', url: 'https://...' },
    //   { label: 'repo', url: 'https://github.com/...' },
    //   { label: 'paper', url: 'https://...' }, // the SSRN link for the data source
    // ],
    // gallery: ['/projects/wildfire-forecasting/error-vs-lead.png', '/projects/wildfire-forecasting/station-1590.png'],
    caseStudy: wildfireCaseStudy,
  },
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
