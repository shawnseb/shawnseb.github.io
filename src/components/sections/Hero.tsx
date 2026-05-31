import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Mail } from 'lucide-react'
import TypewriterText from '@/components/ui/TypewriterText'
import shawnPhoto from '@/assets/shawn.png'

const ROLES = [
  'Software Engineer',
  'ML Researcher',
  'Robotics Engineer',
  'Full-Stack Developer',
]

const tags = ['UT Austin', 'Robotics', 'Machine Learning', 'Full-Stack', 'ROS2', 'PyTorch', 'React']

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
  </svg>
)

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[700px] h-[700px] bg-blue-500/20 rounded-full blur-[130px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-purple-600/12 rounded-full blur-[110px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
        {/* Two-column: text left, photo right — vertically centered */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12">

          {/* Mobile: circular photo above text */}
          <div className="flex justify-center mb-8 lg:hidden">
            <div className="relative">
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-blue-500/60 to-purple-500/30 blur-lg" />
              <img
                src={shawnPhoto}
                alt="Shawn Sebastian"
                className="relative w-28 h-28 object-cover object-top rounded-full border-2 border-blue-400/50"
              />
            </div>
          </div>

          {/* Left: text — flex-[3] gives it ~75% of the space */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5 }}
            className="flex-[3]"
          >
            <motion.div variants={item} className="mb-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-400/50 bg-blue-400/15 text-blue-400 text-sm font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                CS + Math @ UT Austin
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-6xl md:text-7xl font-bold text-slate-100 leading-[1.05] tracking-tight mb-4"
            >
              Shawn<br />Sebastian.
            </motion.h1>

            <motion.div
              variants={item}
              className="text-xl md:text-2xl text-slate-300 font-medium mb-8 h-8"
            >
              <TypewriterText roles={ROLES} typingSpeed={70} deletingSpeed={35} />
            </motion.div>

            {/* Bio paragraphs */}
            <motion.div variants={item} className="space-y-4 text-slate-400 text-base leading-relaxed mb-6">
              <p>
                I'm a Computer Science and Mathematics student at the{' '}
                <span className="text-blue-400 font-medium">University of Texas at Austin</span>{' '}
                (graduating May 2028), building at the intersection of intelligent systems and real-world impact.
              </p>
              <p>
                My work spans reinforcement learning for humanoid robots, production ML pipelines
                for sports media, IoT-driven waste classification, and mobile healthcare apps.
                I care about shipping systems that are both technically sound and actually useful.
              </p>
              <p>
                Outside of engineering, I'm part of the{' '}
                <span className="text-slate-300 font-medium">Directed Reading Program</span>,{' '}
                <span className="text-slate-300 font-medium">Texas Convergent</span>,{' '}
                <span className="text-slate-300 font-medium">Texas Momentum</span>, and{' '}
                <span className="text-slate-300 font-medium">Texas Talaash</span>.
                In my free time I enjoy playing basketball, riding the city bike, and exploring new places.
              </p>
            </motion.div>

            {/* Tags */}
            <motion.div variants={item} className="flex flex-wrap gap-2 mb-8">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-blue-400/10 text-blue-400 border border-blue-400/20"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={item} className="flex flex-wrap gap-3 mb-8">
              <motion.button
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-400 transition-colors text-sm shadow-lg shadow-blue-500/20"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                View My Work
              </motion.button>
              <motion.button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 rounded-xl border border-slate-600 text-slate-300 font-semibold hover:border-blue-400 hover:text-blue-400 transition-colors text-sm"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Get In Touch
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div variants={item} className="flex items-center gap-3">
              {[
                { href: 'https://github.com/shawnseb', icon: <GithubIcon />, label: 'GitHub' },
                { href: 'https://www.linkedin.com/in/shawn-sebastian-216489280/', icon: <LinkedinIcon />, label: 'LinkedIn' },
                { href: 'mailto:shawnsebastian@utexas.edu', icon: <Mail size={20} />, label: 'Email' },
              ].map(({ href, icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-lg border border-slate-600 text-slate-400 hover:border-blue-400 hover:text-blue-400 transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  aria-label={label}
                >
                  {icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: photo — flex-[1] keeps it compact, items-center handles vertical centering */}
          <motion.div
            className="hidden lg:flex lg:flex-[1] lg:justify-center"
            initial={{ opacity: 0, scale: 0.92, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-500/35 to-purple-600/20 blur-2xl" />
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-blue-400/40 to-purple-500/20" />
              <img
                src={shawnPhoto}
                alt="Shawn Sebastian"
                className="relative w-56 h-72 object-cover object-top rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
