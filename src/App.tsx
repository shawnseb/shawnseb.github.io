import { useEffect } from 'react'
import { experiences } from '@/data/experience'
import { projects, type Project } from '@/data/projects'
import { skillCategories } from '@/data/skills'
import photo from '@/assets/shawn.png'

const EMAIL = 'shawnsebastian@utexas.edu'
const GITHUB = 'https://github.com/shawnseb'
const LINKEDIN = 'https://www.linkedin.com/in/shawn-sebastian-216489280/'

const coursework = [
  'Computer Architecture', 'Data Structures', 'Number Theory', 'Linear Algebra',
  'Discrete Math', 'Honors Calc III', 'Space & Robotics',
]

const achievements = [
  { label: 'Rank 5 / 559, Frisco ISD Top Graduates', href: 'https://www.friscoisd.org/article/2660080' },
  { label: '2x DECA Intl Pitch Winner', href: 'https://www.decadirect.org/articles/from-deca-challenge-to-changemakers-angels-among-us' },
  { label: 'Texas Boys State Counselor', href: 'https://www.facebook.com/TexasBoysState/posts/dunning-city-texabestboysstateevermayor-mason-barrcounselors-jakob-lucas-andrew-/1228690692418429/' },
  { label: 'MEANT Engineering Award', href: 'https://www.meant.org/awards--recognition.html' },
]

const projectPath = (project: Project) => project.pageUrl ?? `/projects/${project.id}`

function projectFromPath(pathname: string) {
  const id = pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1]
  return id ? projects.find((p) => p.id === decodeURIComponent(id)) : undefined
}

function Video({ src, label, poster }: { src: string; label?: string; poster?: string }) {
  return (
    <figure>
      <video src={src} poster={poster} controls playsInline preload="metadata" />
      {label && <figcaption>{label}</figcaption>}
    </figure>
  )
}

function ProjectPage({ project }: { project: Project }) {
  useEffect(() => {
    document.title = `${project.title} — Shawn Sebastian`
  }, [project.title])

  return (
    <main>
      <p><a href="/#projects">← Back</a></p>
      <h1>{project.title}</h1>
      <p>{project.longDescription}</p>
      <p className="muted">{project.tech.join(', ')}</p>
      {(project.githubUrl || project.liveUrl) && (
        <p className="links">
          {project.githubUrl && <a href={project.githubUrl}>Source</a>}
          {project.liveUrl && (
            <a href={project.liveUrl}>
              {project.liveUrl.includes('devpost') ? 'Devpost' : 'Live site'}
            </a>
          )}
        </p>
      )}
      {project.mediaUrl && <Video src={project.mediaUrl} poster={project.thumbnail} />}
      {project.videos?.map((v) => <Video key={v.src} {...v} />)}
      {!project.mediaUrl && !project.videos && project.thumbnail && (
        <img className="wide" src={project.thumbnail} alt={project.title} />
      )}
    </main>
  )
}

function Home() {
  // The browser resolves an inbound #section link before React has rendered the
  // sections, so apply it again after mounting.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <main>
      <header>
        <img className="photo" src={photo} alt="Shawn Sebastian" />
        <h1>Shawn Sebastian</h1>
        <p className="muted">CS + Math @ UT Austin</p>
        <p className="links">
          <a href={GITHUB}>GitHub</a>
          <a href={LINKEDIN}>LinkedIn</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </header>

      <p>
        I'm a Computer Science and Mathematics student at the University of Texas at
        Austin (graduating May 2028), building at the intersection of intelligent
        systems and real-world impact.
      </p>
      <p>
        My work spans reinforcement learning for humanoid robots, production ML
        pipelines for sports media, IoT-driven waste classification, and mobile
        healthcare apps. I care about shipping systems that are both technically sound
        and actually useful.
      </p>
      <p>
        Outside of engineering, I'm part of the Directed Reading Program, Texas
        Convergent, Texas Momentum, and Texas Talaash. In my free time I enjoy playing
        basketball, riding the city bike, and exploring new places. I'm open to
        research roles, SWE internships, and interesting problems.
      </p>

      <section id="experience">
        <h2>Experience</h2>
        <ul className="plain">
          {experiences.map((exp) => (
            <li key={exp.id}>
              {exp.videoUrl ? <a href={exp.videoUrl}>{exp.company}</a> : exp.company}
              <br />
              <span className="muted">{exp.role} · {exp.period}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <ul className="plain">
          {projects.map((p) => (
            <li key={p.id}>
              <a href={projectPath(p)}>{p.title}</a>
              <br />
              <span className="muted">{p.description}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        {skillCategories.map((cat) => (
          <p key={cat.label}><strong>{cat.label}:</strong> {cat.skills.join(', ')}</p>
        ))}
      </section>

      <section id="education">
        <h2>Education</h2>
        <article>
          <h3>University of Texas at Austin</h3>
          <p className="muted">B.S. Computer Science & Mathematics · Aug 2025 – May 2028</p>
          <p>Coursework: {coursework.join(', ')}</p>
        </article>
        <article>
          <h3>Lebanon Trail High School</h3>
          <p className="muted">Frisco, TX · Graduated May 2025</p>
          <ul>
            {achievements.map((a) => (
              <li key={a.label}>{a.href ? <a href={a.href}>{a.label}</a> : a.label}</li>
            ))}
          </ul>
        </article>
      </section>

      <section id="publication">
        <h2>Publication</h2>
        <p>
          <a href="https://arxiv.org/html/2509.18139v1">
            Comparative Analysis of FOLD-SE vs. FOLD-R++ in Binary Classification and
            XGBoost in Multi-Category Classification
          </a>
        </p>
        <p>
          Demonstrates that explainable rule-based classifiers (FOLD-SE) can match or
          exceed black-box model accuracy, achieving 9.18% higher accuracy than XGBoost
          across seven multi-class datasets.
        </p>
        <p className="muted">Murthy, Sebastian, et al. · UT Dallas ALPS Lab · arXiv 2025</p>
      </section>
    </main>
  )
}

export default function App() {
  const project = projectFromPath(window.location.pathname)

  // /projects/<id> for a project that has its own page is a redirect to it.
  useEffect(() => {
    if (project?.pageUrl) window.location.replace(project.pageUrl)
  }, [project])

  return project && !project.pageUrl ? <ProjectPage project={project} /> : <Home />
}
