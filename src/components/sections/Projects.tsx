import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Play, ChevronRight, X } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { projects, type Project } from '@/data/projects'

const projectPath = (project: Project) => project.pageUrl ?? `/projects/${project.id}`

const VIDEO_FILE = /\.(mp4|mov|webm|ogg)$/i

// YouTube watch/share links don't render in an iframe; only /embed/ URLs do.
function toEmbedUrl(url: string): string {
  const id =
    url.match(/[?&]v=([\w-]{11})/)?.[1] ??
    url.match(/youtu\.be\/([\w-]{11})/)?.[1]
  return id ? `https://www.youtube.com/embed/${id}` : url
}

function projectByPath(pathname: string): Project | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/)
  if (!match) return null
  return projects.find((p) => p.id === decodeURIComponent(match[1])) ?? null
}

// Projects with a standalone page are never shown in the modal.
function projectFromPath(pathname: string): Project | null {
  const project = projectByPath(pathname)
  return project && !project.pageUrl ? project : null
}

const GithubIcon = ({ size = 14 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
  </svg>
)

function ProjectVideo({
  src,
  poster,
  autoPlay = false,
  className,
}: {
  src: string
  poster?: string
  autoPlay?: boolean
  className: string
}) {
  const ref = useRef<HTMLVideoElement>(null)

  // Start playback by hand rather than via the `autoplay` attribute: React sets
  // `muted` as a property and never reflects the attribute, so the browser can
  // evaluate its autoplay policy while the element still looks unmuted and
  // refuse to start. Muting first, then calling play(), is deterministic.
  useEffect(() => {
    const el = ref.current
    if (!el || !autoPlay) return
    el.muted = true
    const start = () => { el.play().catch(() => {}) }
    if (el.readyState >= 2) start()
    else el.addEventListener('loadeddata', start, { once: true })
    return () => el.removeEventListener('loadeddata', start)
  }, [autoPlay, src])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      controls
      muted={autoPlay}
      preload={autoPlay ? 'auto' : 'metadata'}
      playsInline
      className={className}
    />
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    const previousTitle = document.title
    document.title = `${project.title} — Shawn Sebastian`
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      document.title = previousTitle
    }
  }, [onClose, project.title])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-800 border border-slate-700 shadow-2xl"
        initial={{ opacity: 0, y: 36, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        {/* Thumbnail or video at top */}
        {project.mediaUrl && VIDEO_FILE.test(project.mediaUrl) ? (
          <div className="aspect-video w-full overflow-hidden rounded-t-3xl bg-black">
            <ProjectVideo
              src={project.mediaUrl}
              poster={project.thumbnail}
              autoPlay
              className="w-full h-full object-contain bg-black"
            />
          </div>
        ) : project.mediaUrl ? (
          <div className="aspect-video w-full overflow-hidden rounded-t-3xl bg-slate-900">
            <iframe
              src={toEmbedUrl(project.mediaUrl)}
              title={project.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : project.thumbnail ? (
          <div className="aspect-video w-full overflow-hidden rounded-t-3xl">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className={`h-1.5 w-full rounded-t-3xl bg-gradient-to-r ${project.gradient.replace('/20', '/80')}`} />
        )}

        {/* Thin gradient accent below image */}
        <div className={`h-0.5 w-full bg-gradient-to-r ${project.gradient.replace('/20', '/60')}`} />

        <div className="p-6 md:p-8">
          {/* Title + close */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              {project.featured && (
                <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-mono bg-blue-400/15 text-blue-400 border border-blue-400/25 mb-2">
                  Featured
                </span>
              )}
              <h2 className="text-2xl font-bold text-slate-100 leading-snug">{project.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-slate-400 hover:text-slate-200 transition-colors"
              aria-label="Close"
            >
              <X size={15} />
            </button>
          </div>

          {/* Long description */}
          <p className="text-slate-300 text-sm leading-relaxed mb-6">{project.longDescription}</p>

          {/* Demo videos — first one autoplays muted, the rest wait for a click */}
          {project.videos && project.videos.length > 0 && (
            <div className="mb-6">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Demo Videos</p>
              <div className="grid grid-cols-1 gap-3">
                {project.videos.map((v, i) => (
                  <div key={v.src} className="flex flex-col gap-1">
                    <ProjectVideo
                      src={v.src}
                      autoPlay={i === 0}
                      // The clips are portrait phone captures — cap the height and
                      // centre them instead of letterboxing into a 16:9 box.
                      className="mx-auto h-[50vh] max-h-[460px] w-auto max-w-full rounded-xl bg-black object-contain"
                    />
                    <p className="text-[11px] text-slate-500 text-center font-mono">{v.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech */}
          <div className="mb-6">
            <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-700 text-slate-300 border border-slate-600">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-700">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-slate-100 text-sm font-medium transition-colors"
                >
                  <GithubIcon size={15} /> View Source
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 text-sm font-medium transition-colors border border-blue-400/30"
                >
                  <ExternalLink size={14} />
                  {project.liveUrl.includes('devpost') ? 'View on Devpost' : 'View Live'}
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project
  index: number
  onClick: () => void
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle new-tab / new-window clicks natively, and let a
    // project with its own page navigate there instead of opening the modal.
    if (project.pageUrl) return
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    onClick()
  }

  return (
    <motion.a
      href={projectPath(project)}
      onClick={handleClick}
      className="group flex flex-col rounded-2xl bg-slate-800/70 border border-slate-700 hover:border-blue-400/50 transition-all duration-200 overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.15 } }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${project.gradient}`}>
            <Play size={28} className="text-slate-400" fill="currentColor" />
          </div>
        )}
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        {/* Featured badge */}
        {project.featured && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-mono bg-blue-500/90 text-white border border-blue-400/40">
            Featured
          </span>
        )}
      </div>

      {/* Gradient accent line */}
      <div className={`h-0.5 w-full bg-gradient-to-r ${project.gradient.replace('/20', '/60')}`} />

      {/* Content */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="text-slate-100 font-semibold text-sm leading-snug group-hover:text-blue-300 transition-colors mb-1">
            {project.title}
          </h3>
          <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-1">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-700 text-slate-400 border border-slate-600">
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-500">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-1 text-slate-600 group-hover:text-blue-400 transition-colors">
          <span className="text-[11px] font-mono">View details</span>
          <ChevronRight size={11} />
        </div>
      </div>
    </motion.a>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(
    () => projectFromPath(window.location.pathname)
  )
  const featured = projects.filter((p: Project) => p.featured)
  const rest = projects.filter((p: Project) => !p.featured)
  const ordered = [...featured, ...rest]

  // Deep link: once the modal is dismissed, land on the Projects section rather
  // than the top of the page. Deferred to onExitComplete because the open modal
  // locks body scrolling, which blocks any scroll while it is still mounted.
  const scrollOnClose = useRef(projectFromPath(window.location.pathname) !== null)

  // /projects/<id> for a project that has its own page is a redirect to it.
  useEffect(() => {
    const target = projectByPath(window.location.pathname)?.pageUrl
    if (target) window.location.replace(target)
  }, [])

  // Keep the modal in sync with Back / Forward navigation.
  useEffect(() => {
    const onPopState = () => setSelected(projectFromPath(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const openProject = (project: Project) => {
    window.history.pushState({ projectId: project.id }, '', projectPath(project))
    setSelected(project)
  }

  const closeProject = () => {
    if (projectFromPath(window.location.pathname)) {
      window.history.pushState({}, '', '/')
    }
    setSelected(null)
  }

  return (
    <section id="projects" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-4">
          <SectionHeader tag="// PROJECTS" title="Projects" />
          <a
            href="https://github.com/shawnseb"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition-colors mb-16"
          >
            All on GitHub <ChevronRight size={14} />
          </a>
        </div>

        {/* Responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ordered.map((project: Project, i: number) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => openProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence
        onExitComplete={() => {
          if (!scrollOnClose.current) return
          scrollOnClose.current = false
          document.getElementById('projects')?.scrollIntoView()
        }}
      >
        {selected && (
          <ProjectModal project={selected} onClose={closeProject} />
        )}
      </AnimatePresence>
    </section>
  )
}
