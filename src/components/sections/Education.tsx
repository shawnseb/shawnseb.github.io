import { motion } from 'framer-motion'
import { BookOpen, Trophy, ExternalLink, FileText } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import ScrollReveal from '@/components/ui/ScrollReveal'
import longhornImg from '@/assets/longhorn.png'
import lthsImg from '@/assets/logo-lths.png'

const coursework = [
  'Computer Architecture',
  'Data Structures',
  'Number Theory',
  'Linear Algebra',
  'Discrete Math',
  'Honors Calc III',
  'Space & Robotics',
]

const orgs = ['Directed Reading Program', 'Texas Convergent', 'Texas Momentum', 'Texas Talaash']

const hsAchievements = [
  {
    icon: '🎓',
    label: 'Rank 5 / 559 — Frisco ISD Top Graduates',
    href: 'https://www.friscoisd.org/news/article/2025/05/06/frisco-isd-recognizes-top-10-graduates',
  },
  {
    icon: '🏆',
    label: '2x DECA Intl Pitch Winner',
    href: 'https://www.decadirect.org/articles/from-deca-challenge-to-changemakers-angels-among-us',
  },
  {
    icon: '🥇',
    label: 'Top 10 BPA National',
    href: undefined,
  },
  {
    icon: '🌊',
    label: 'Top 10 Blue Ocean Pitches',
    href: undefined,
  },
  {
    icon: '🇺🇸',
    label: 'Texas Boys State Counselor',
    href: 'https://www.facebook.com/TexasBoysState/posts/dunning-city-texabestboysstateevermayor-mason-barrcounselors-jakob-lucas-andrew-/1228690692418429/',
  },
  {
    icon: '⚡',
    label: 'MEANT Engineering Award',
    href: 'https://www.meant.org/awards--recognition.html',
  },
]

function CardShell({ gradient, children }: { gradient: string; children: React.ReactNode }) {
  return (
    <motion.div
      className="rounded-2xl bg-slate-800/60 border border-slate-700 overflow-hidden"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <div className={`h-0.5 w-full bg-gradient-to-r ${gradient}`} />
      <div className="p-8">{children}</div>
    </motion.div>
  )
}

export default function Education() {
  return (
    <section id="education" className="relative z-10 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader tag="// EDUCATION" title="Education" />

        <div className="space-y-6">
          {/* University of Texas at Austin */}
          <CardShell gradient="from-blue-500 via-blue-400 to-indigo-500">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-xl bg-black overflow-hidden flex items-center justify-center">
                  <img src={longhornImg} alt="UT Austin" className="w-full h-full object-contain" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-100 mb-1">University of Texas at Austin</h3>
                <p className="text-blue-400 text-sm font-medium mb-1">B.S. Computer Science & Mathematics</p>
                <p className="text-slate-400 text-sm mb-5">Aug 2025 – May 2028 · Austin, TX</p>

                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-2 text-slate-300 text-xs font-medium uppercase tracking-wider">
                    <BookOpen size={12} className="text-blue-400" /> Coursework
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {coursework.map((c) => (
                      <span key={c} className="px-2.5 py-1 rounded-lg text-xs bg-slate-700 text-slate-300 border border-slate-600 font-mono">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-slate-300 text-xs font-medium uppercase tracking-wider mb-2">Organizations</p>
                  <div className="flex flex-wrap gap-2">
                    {orgs.map((o) => (
                      <span key={o} className="px-2.5 py-1 rounded-lg text-xs bg-slate-700/60 text-slate-400 border border-slate-600">
                        {o}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardShell>

          {/* Lebanon Trail High School */}
          <CardShell gradient="from-amber-500 via-orange-400 to-rose-500">
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-xl bg-white overflow-hidden flex items-center justify-center">
                  <img src={lthsImg} alt="Lebanon Trail High School" className="w-full h-full object-contain p-1" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-100 mb-1">Lebanon Trail High School</h3>
                <p className="text-amber-400 text-sm font-medium mb-1">Frisco ISD · Frisco, TX</p>
                <p className="text-slate-400 text-sm mb-5">Graduated May 2025</p>

                <div>
                  <div className="flex items-center gap-2 mb-3 text-slate-300 text-xs font-medium uppercase tracking-wider">
                    <Trophy size={12} className="text-amber-400" /> Achievements
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {hsAchievements.map((a, i) => (
                      <ScrollReveal key={a.label} delay={i * 0.06}>
                        {a.href ? (
                          <a
                            href={a.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 p-3 rounded-xl bg-slate-700/50 border border-slate-600 hover:border-amber-400/40 hover:bg-slate-700/80 transition-colors group"
                          >
                            <span className="text-base">{a.icon}</span>
                            <span className="text-xs text-slate-300 group-hover:text-slate-100 transition-colors flex-1">{a.label}</span>
                            <ExternalLink size={10} className="text-slate-600 group-hover:text-amber-400 transition-colors shrink-0" />
                          </a>
                        ) : (
                          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-700/50 border border-slate-600">
                            <span className="text-base">{a.icon}</span>
                            <span className="text-xs text-slate-300">{a.label}</span>
                          </div>
                        )}
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardShell>

          {/* Research Publication */}
          <motion.a
            href="https://arxiv.org/html/2509.18139v1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 p-5 rounded-2xl bg-slate-800/60 border border-slate-700 hover:border-blue-400/40 transition-colors group block"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-400/10 border border-blue-400/20 flex items-center justify-center mt-0.5">
              <FileText size={16} className="text-blue-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] font-mono text-blue-400 uppercase tracking-wider mb-1">Research Publication · arXiv 2025</p>
                  <h4 className="text-slate-100 font-semibold text-sm leading-snug group-hover:text-blue-300 transition-colors">
                    Comparative Analysis of FOLD-SE vs. FOLD-R++ in Binary Classification and XGBoost in Multi-Category Classification
                  </h4>
                </div>
                <ExternalLink size={13} className="text-slate-600 group-hover:text-blue-400 transition-colors shrink-0 mt-1" />
              </div>
              <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                Demonstrates that explainable rule-based classifiers (FOLD-SE) can match or exceed black-box model accuracy — achieving 9.18% higher accuracy than XGBoost across seven multi-class datasets.
              </p>
              <p className="text-slate-500 text-xs mt-1 font-mono">Murthy, Sebastian, et al. · UT Dallas ALPS Lab</p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
