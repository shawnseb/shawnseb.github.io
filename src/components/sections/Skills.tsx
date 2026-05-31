import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Code2, Monitor, Server, Brain } from 'lucide-react'
import type { ReactNode } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'
import { skillCategories, type SkillCategory } from '@/data/skills'

const iconMap: Record<string, ReactNode> = {
  Code2: <Code2 size={20} />,
  Monitor: <Monitor size={20} />,
  Server: <Server size={20} />,
  Brain: <Brain size={20} />,
}

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader tag="// SKILLS" title="Skills" />

        <motion.div
          className="grid sm:grid-cols-2 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skillCategories.map((cat: SkillCategory) => (
            <motion.div
              key={cat.label}
              variants={cardVariants}
              className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700 hover:border-slate-600 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-blue-400/10 border border-blue-400/20 flex items-center justify-center text-blue-400">
                  {iconMap[cat.icon]}
                </div>
                <h3 className="text-slate-100 font-semibold">{cat.label}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill: string) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-slate-700/80 text-slate-300 border border-slate-600 hover:border-blue-400/40 hover:text-blue-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
