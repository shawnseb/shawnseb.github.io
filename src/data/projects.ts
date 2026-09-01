import thumbRoboticArm from '@/assets/thumb-robotic-arm.jpg'
import thumbLaserCalibration from '@/assets/thumb-laser-calibration.jpg'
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
  /** A project with its own standalone page: the card links straight there
   *  instead of opening the modal, and /projects/<id> redirects to it. */
  pageUrl?: string
  githubUrl?: string
  mediaUrl?: string
  videos?: { src: string; label: string }[]
  thumbnail?: string
  featured: boolean
  gradient: string
}

export const projects: Project[] = [
  {
    id: 'robotic-arm',
    title: 'Obstacle Avoiding Robotic Arm',
    description:
      'CuRoboV2 motion planning on a Kinova Gen3 arm — 100% static-obstacle avoidance, with live replanning driven by depth cameras and lidar.',
    longDescription:
      'Implemented CuRoboV2 on a Kinova Gen3 robotic arm, successfully avoiding static obstacles 100% of the time. Incorporated real-time data from two depth cameras and a lidar unit to build a live world representation the planner solves against. Designed an API that monitors the path trajectory for collisions, then stops and replans around obstacles that appear mid-motion. Solo-demoed the system to high school students and to executives at Tesla and LG, fielding their questions.',
    tech: ['Python', 'PyTorch', 'ROS2', 'CuRobo', 'Sensor Integration', 'Linux'],
    videos: [
      {
        src: '/curobo-no-obstacle.mp4',
        label: 'CuRoboV2 motion planner with obstacle avoidance — no blocking obstacle',
      },
      {
        src: '/curobo-arms-obstacle.mov',
        label: 'CuRoboV2 obstacle avoidance with my arms as obstacles (same goal pose)',
      },
      {
        src: '/curobo-path-monitoring.mov',
        label: 'CuRoboV2 path monitoring — replanning when a change in the environment causes a collision (same goal)',
      },
    ],
    thumbnail: thumbRoboticArm,
    featured: true,
    gradient: 'from-violet-500/20 to-indigo-500/20',
  },
  {
    id: 'laser-calibration',
    title: 'Sphere-Based Laser Scanner Auto-Calibration System',
    description:
      'Automated hand-eye calibration for a laser profiler on a FANUC M700, recovering the scanner-to-flange transform from sphere observations.',
    longDescription:
      'Built an automated hand-eye calibration pipeline for a laser profiler mounted on a FANUC M700, driven over RMI. Wrote a solver that projects the calibration sphere into the sensor frame to recover the scanner-to-flange transform. Designed a randomized 160° hemisphere sampling strategy to eliminate rank-deficiency in the calibration solve. Implemented a Dijkstra-based shortest-path solver over multi-solution IK candidates, minimizing total joint travel between calibration poses.',
    tech: ['Python', 'NumPy', 'SciPy', 'Sensor Integration', 'FANUC RMI'],
    videos: [
      {
        src: '/laser-scanner-calibration.mp4',
        label: 'Automated calibration routine running on the FANUC M700',
      },
    ],
    thumbnail: thumbLaserCalibration,
    featured: true,
    gradient: 'from-amber-500/20 to-yellow-500/20',
  },
  {
    id: 'reactionwheel',
    title: 'Reaction Wheel Testbed',
    description: 'Raspberry Pi 5 attitude control system with PD/PID loops, OpenCV ball tracking, and real-time web telemetry.',
    longDescription:
      'Built a fully functional reaction wheel testbed using Raspberry Pi 5, BNO085 IMU, and an H-Bridge motor controller. Designed and 3D-printed all mechanical components in Onshape: a PETG flywheel (23cm diameter), conical bearing block, and circular base allowing 21° max tilt. Implemented PD control loops for perturbation stabilization (avg 1.32s) and PID + OpenCV for tennis ball tracking up to 40cm. Built a real-time web telemetry dashboard for remote RPM monitoring and control parameter tuning.',
    tech: ['Raspberry Pi 5', 'Python', 'OpenCV', 'PID Control', 'Flask', 'Onshape', 'IMU', '3D Printing'],
    githubUrl: 'https://github.com/tasfri236-design/wheel',
    mediaUrl: '/reaction-wheel.mp4',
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
    description: 'AI productivity assistant that breaks long-term goals into weekly objectives and schedules them straight into Google Calendar through natural conversation.',
    longDescription:
      'WakeUp turns long-term goals into an actionable plan. Set a goal and a deadline, and the AI generates a structured breakdown of weekly objectives spanning up to 52 weeks, tracked as an interactive checklist. A two-way Google Calendar integration renders your week in a visual 5 AM–11 PM grid, and an AI secretary chatbot schedules events from plain language ("schedule a library visit from 2 to 3:30 PM"), confirming details before writing them to your calendar. It is context-aware of your goals, objectives, and the day ahead, and can produce daily summaries. Upload a screenshot of a schedule and image recognition extracts the event details — including recurrence — for one-click import. Built on Firebase with Google OAuth 2.0 sign-in and automatic access-token refresh.',
    tech: ['React', 'Firebase', 'Google Calendar API', 'Google OAuth 2.0', 'AI Agents', 'Image Recognition'],
    githubUrl: 'https://github.com/shawnseb/WakeUp',
    thumbnail: thumbWakeUp,
    featured: false,
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    id: 'homebowls',
    title: 'Homebowls.com',
    description: 'Multi-vendor marketplace giving home cooks the back office of a restaurant — menu, schedule, payments and analytics.',
    longDescription:
      'Founded and built a full multi-vendor marketplace from scratch, for the cook rather than the diner: each kitchen gets its own storefront, a menu editor, two kinds of schedule (a weekly routine and one-off specialty dates), and sales analytics. Reads go straight to Firestore while every write is brokered through a Cloud Function, which keeps account type and Stripe status out of the browser\'s reach. Integrated Stripe Connect for payments and payouts, charging a subscription rather than a commission. Managed 10 registered home cooks and handled the full product lifecycle. The domain has since lapsed, so the case study below documents the system in full.',
    tech: ['React', 'TypeScript', 'Firebase', 'Cloud Functions', 'Stripe Connect', 'Tailwind CSS'],
    pageUrl: '/homebowls/',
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
