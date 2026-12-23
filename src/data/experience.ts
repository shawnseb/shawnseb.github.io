export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  /** Demo video; the company name links to it. */
  videoUrl?: string
}

export const experiences: Experience[] = [
  {
    id: 'robotics',
    company: 'UT Autonomous Mobile Robotics Lab',
    role: 'Software Engineer & Researcher',
    period: 'Oct 2025 – Present',
    location: 'Austin, TX',
    videoUrl: '/webviz.mp4',
  },
  {
    id: 'tape',
    company: 'Tape Sports',
    role: 'Software Engineer — Backend & ML',
    period: 'Jan 2026 – Apr 2026',
    location: 'Austin, TX',
  },
  {
    id: 'parcera',
    company: 'Parcera.ai',
    role: 'Software Engineer',
    period: 'May 2026 – Jul 2026',
    location: 'Irving, TX',
  },
  {
    id: 'longhorn',
    company: 'Longhorn Life Sciences',
    role: 'Software Engineer — Mobile & Full Stack',
    period: 'Feb 2026 – Apr 2026',
    location: 'Austin, TX',
    videoUrl: 'https://www.youtube.com/watch?v=V6Gfiujeuh0&t=7727s',
  },
]
