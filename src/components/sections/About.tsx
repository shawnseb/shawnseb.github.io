import ScrollReveal from '@/components/ui/ScrollReveal'

const tags = ['UT Austin', 'Robotics', 'Machine Learning', 'Full-Stack', 'ROS2', 'PyTorch', 'React']

export default function About() {
  return (
    <section id="about" className="relative z-10 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <div className="space-y-5 text-slate-400 leading-relaxed text-base">
            <p>
              I'm a Computer Science and Mathematics student at the{' '}
              <span className="text-blue-400 font-medium">University of Texas at Austin</span>{' '}
              (graduating May 2028), building at the intersection of intelligent
              systems and real-world impact. 
            </p>
            <p>
              My work spans reinforcement learning for humanoid robots, production ML pipelines
              for sports media, IoT-driven waste classification, and mobile healthcare apps.
              I care about shipping systems that are both technically sound and actually useful.
            </p>
            <p>
              Outside of engineering, I'm part of the{' '}
              <span className="text-slate-300 font-medium">Directed Reading Program</span>,{' '}
              <span className="text-slate-300 font-medium">Texas Convergent</span>, {' '}
              <span className="text-slate-300 font-medium">Texas Momentum</span>, {' '}and {' '}
              <span className="text-slate-300 font-medium">Texas Talaash</span> {' '}
              several other organizations on campus that sit at the edge of technology and
              real-world application.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-blue-400/10 text-blue-400 border border-blue-400/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
