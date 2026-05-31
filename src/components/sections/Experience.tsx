import { motion } from 'framer-motion'
import { MapPin, Calendar, Play, FileText } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { experiences, type Experience } from '@/data/experience'

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const hasMedia = Boolean(exp.mediaUrl)

  return (
    <motion.div
      className="relative pl-8 pb-12 last:pb-0"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
    >
      {/* Left timeline line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-700" />
      {/* Timeline dot */}
      <div
        className="absolute left-[-4px] top-5 w-2 h-2 rounded-full border-2 border-blue-400"
        style={{ backgroundColor: '#0F172A' }}
      />

      <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700 hover:border-blue-400/40 transition-colors">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          {/* Company logo */}
          {exp.logo && (
            <div
              className="flex-shrink-0 w-11 h-11 rounded-xl overflow-hidden flex items-center justify-center"
              style={{ backgroundColor: exp.logoBg ?? '#1E293B' }}
            >
              <img
                src={exp.logo}
                alt={exp.company}
                className="w-full h-full object-contain p-1"
              />
            </div>
          )}

          <div className="flex-1 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
            <div>
              <h3 className="text-slate-100 font-semibold text-base">{exp.role}</h3>
              <p className="text-blue-400 text-sm font-medium mt-0.5">{exp.company}</p>
            </div>
            <div className="flex flex-col gap-1 sm:items-end text-xs text-slate-400 shrink-0">
              <span className="flex items-center gap-1"><Calendar size={11} /> {exp.period}</span>
              <span className="flex items-center gap-1"><MapPin size={11} /> {exp.location}</span>
            </div>
          </div>
        </div>

        {/* Bullets */}
        <ul className="space-y-2 mb-4">
          {exp.description.map((bullet: string, i: number) => (
            <li key={i} className="flex items-start gap-2 text-slate-300 text-sm leading-relaxed">
              <span className="text-blue-400/70 mt-1.5 text-[8px]">●</span>
              {bullet}
            </li>
          ))}
        </ul>

        {/* Inline video gallery */}
        {exp.videos && exp.videos.length > 0 && (
          <div className="mb-5">
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-2">Demo Videos</p>
            <div className={`grid gap-3 ${exp.videos.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
              {exp.videos.map((v) => (
                <div key={v.src} className="flex flex-col gap-1">
                  <video
                    src={v.src}
                    controls
                    playsInline
                    className="w-full rounded-xl aspect-video bg-black"
                  />
                  <p className="text-[11px] text-slate-500 text-center font-mono">{v.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer: skills + media pill */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {exp.skills.map((skill: string) => (
              <span
                key={skill}
                className="px-2 py-0.5 rounded-full text-xs font-mono bg-slate-700 text-slate-300 border border-slate-600"
              >
                {skill}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {hasMedia && (
              <a
                href={exp.mediaUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-blue-400/40 text-blue-400 hover:bg-blue-400/10 transition-colors"
              >
                <Play size={10} fill="currentColor" /> Watch Demo
              </a>
            )}
            {exp.pitchDeckUrl && (
              <a
                href={exp.pitchDeckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-amber-400/40 text-amber-400 hover:bg-amber-400/10 transition-colors"
              >
                <FileText size={10} /> Pitch Deck
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader tag="// EXPERIENCE" title="Experience" />
        <div className="relative">
          {experiences.map((exp: Experience, i: number) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
