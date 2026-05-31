import thumbReactionWheel from '@/assets/thumb-reaction-wheel.jpg'
import thumbPCB from '@/assets/thumb-pcb.jpg'
import thumbWakeUp from '@/assets/thumb-wakeup.png'
import thumbHomebowls from '@/assets/thumb-homebowls.png'
import thumbCPU from '@/assets/thumb-cpu.png'
import thumbMemory from '@/assets/thumb-memory.png'

export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  tech: string[]
  liveUrl?: string
  githubUrl?: string
  mediaUrl?: string
  thumbnail?: string
  featured: boolean
  gradient: string
}

export const projects: Project[] = [
  {
    id: 'reactionwheel',
    title: 'Reaction Wheel Testbed',
    description: 'Raspberry Pi 5 attitude control system with PD/PID loops, OpenCV ball tracking, and real-time web telemetry.',
    longDescription:
      'Built a fully functional reaction wheel testbed using Raspberry Pi 5, BNO085 IMU, and an H-Bridge motor controller. Designed and 3D-printed all mechanical components in Onshape: a PETG flywheel (23cm diameter), conical bearing block, and circular base allowing 21° max tilt. Implemented PD control loops for perturbation stabilization (avg 1.32s) and PID + OpenCV for tennis ball tracking up to 40cm. Built a real-time web telemetry dashboard for remote RPM monitoring and control parameter tuning.',
    tech: ['Raspberry Pi 5', 'Python', 'OpenCV', 'PID Control', 'Flask', 'Onshape', 'IMU', '3D Printing'],
    githubUrl: 'https://github.com/shawnseb',
    mediaUrl: '',
    thumbnail: thumbReactionWheel,
    featured: true,
    gradient: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    id: 'pcbcopilot',
    title: 'PCB Copilot',
    description: 'AI-assisted hardware design tool that transforms datasheets and circuit concepts into buildable PCB designs — built at Hook\'Em Hacks.',
    longDescription:
      'Built at Hook\'Em Hacks hackathon. PCB Copilot uses multimodal AI to extract design information from technical documentation, calculate supporting component choices, source purchasable parts with real-world availability, and visualize schematics for rapid iteration — bridging the gap between circuit concepts and production-ready designs.',
    tech: ['Next.js', 'TypeScript', 'AWS Bedrock', 'Google Gemini API', 'Tailwind CSS', 'Auth0', 'SSE'],
    githubUrl: 'https://github.com/ShreyasRiddle/pcb-copilot',
    liveUrl: 'https://devpost.com/software/pcb-copilot',
    thumbnail: thumbPCB,
    featured: false,
    gradient: 'from-rose-500/20 to-pink-500/20',
  },
  {
    id: 'wakeup',
    title: 'WakeUp',
    description: 'Developer productivity tool that monitors GitHub repositories and surfaces stale issues and PRs needing attention.',
    longDescription:
      'Built to reduce developer context-switching by automating nudges for stale GitHub issues and pull requests, so nothing slips through the cracks in fast-moving repos.',
    tech: ['TypeScript', 'GitHub API', 'Node.js'],
    githubUrl: 'https://github.com/shawnseb/WakeUp',
    thumbnail: thumbWakeUp,
    featured: false,
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    id: 'homebowls',
    title: 'Homebowls.com',
    description: 'Multi-vendor marketplace for home-based cooks to sell food online.',
    longDescription:
      'Founded and built a full multi-vendor marketplace from scratch. Integrated Stripe for secure payments, managed 10 registered home cooks, and handled the full product lifecycle.',
    tech: ['React', 'Stripe API', 'JavaScript', 'CSS'],
    liveUrl: 'https://homebowls.com',
    githubUrl: 'https://github.com/shawnseb',
    thumbnail: thumbHomebowls,
    featured: false,
    gradient: 'from-orange-500/20 to-amber-500/20',
  },
  {
    id: 'cpu-emulator',
    title: 'CPU System Emulator',
    description: 'Hardware emulator for the chArm-v3 ISA with a five-stage pipeline and two-level cache simulator.',
    longDescription:
      'Engineered a hardware emulator for the chArm-v3 ISA with a five-stage pipeline (fetch, decode, execute, memory, writeback) and a two-level cache simulator, achieving a 15% improvement in execution speed. Validated hazard control mechanisms with 10+ test cases, ensuring robust performance across diverse scenarios.',
    tech: ['C', 'Pipelining', 'Cache Simulation', 'Hazard Control'],
    thumbnail: thumbCPU,
    featured: false,
    gradient: 'from-slate-400/20 to-zinc-500/20',
  },
  {
    id: 'memory-management',
    title: 'Memory Management System',
    description: 'Custom malloc/free implementation with coalescing, achieving 93% space efficiency.',
    longDescription:
      'Engineered a memory management system with malloc, free list, and free() using coalescing for dynamic memory allocation. Achieved 93% space efficiency through optimized block management and validated with 30+ test cases for robust performance.',
    tech: ['C', 'Memory Management', 'Dynamic Allocation', 'Coalescing'],
    thumbnail: thumbMemory,
    featured: false,
    gradient: 'from-cyan-500/20 to-sky-500/20',
  },
]
