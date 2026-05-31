import ScrollReveal from './ScrollReveal'

interface SectionHeaderProps {
  tag: string
  title: string
  subtitle?: string
  centered?: boolean
}

export default function SectionHeader({ tag, title, subtitle, centered = false }: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      <ScrollReveal>
        <span className="font-mono text-sm text-blue-400">{tag}</span>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <h2 className="mt-2 text-4xl font-bold text-slate-100 md:text-5xl">{title}</h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={0.2}>
          <p className="mt-4 text-lg text-slate-400">{subtitle}</p>
        </ScrollReveal>
      )}
    </div>
  )
}
