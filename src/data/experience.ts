import logoLLS from '@/assets/logo-lls.png'
import logoParcera from '@/assets/logo-parcera.png'
import logoTape from '@/assets/logo-tape.png'
import logoLonghorn from '@/assets/longhorn.png'

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  description: string[]
  skills: string[]
  color: string
  logo?: string
  logoBg?: string
  mediaUrl?: string
  pitchDeckUrl?: string
  videos?: { src: string; label: string }[]
}

export const experiences: Experience[] = [
  {
    id: 'robotics',
    company: 'UT Autonomous Mobile Robotics Lab',
    role: 'Software Engineer & Researcher',
    period: 'Oct 2025 – Present',
    location: 'Austin, TX',
    description: [
      'Utilizing Isaac Sim to optimize and set up physics training environments for humanoid robot T1-Booster',
      'Defining task-specific rewards and environments for kicking and walking policies',
      'Writing Slurm scripts to train policies and run hyper-parameter sweeps using Docker images on an HPC Cluster',
      'Developed a ROS2 + C++ visualization for RoboCup (Japan) reducing bugs by 80% and network lag by 70%',
      'Implemented collision-avoiding path planning using CuRobo on a Kinova 7 DOF robotic arm, improving capabilities in unstructured environments by 200% while commanded by a VLA model',
    ],
    skills: ['Python', 'ROS2', 'C++', 'Isaac Sim', 'Docker', 'PyTorch', 'CuRobo'],
    color: '#60A5FA',
    logo: logoLonghorn,
    logoBg: '#000000',
    mediaUrl: '',
    videos: [
      { src: '/robotarm.mp4', label: 'Robotic Arm — CuRobo Path Planning' },
      { src: '/webviz.mov', label: 'ROS2 Web Visualization' },
    ],
  },
  {
    id: 'tape',
    company: 'Tape Sports',
    role: 'Software Engineer — Backend & ML',
    period: 'Jan 2026 – Apr 2026',
    location: 'Austin, TX',
    description: [
      'Built an ML pipeline powering AI-generated sports highlights using X3D-S, YOLOv8, and Ultralytics',
      'Trained a hoop classification model with a public RoboFlow dataset, achieving 99% accuracy',
      'Implemented robust player-tracking and shot-outcome logic for made/missed classification at 98% accuracy',
      'Shipped backend ML services end-to-end, improving accuracy by 30% and reducing latency by 40%',
    ],
    skills: ['Python', 'YOLOv8', 'X3D-S', 'PyTorch', 'Flask', 'Ultralytics'],
    color: '#F59E0B',
    logo: logoTape,
    logoBg: '#000000',
    mediaUrl: '',
    pitchDeckUrl: '/tape-pitch-deck.pdf',
  },
  {
    id: 'parcera',
    company: 'Parcera.ai',
    role: 'Software Engineer',
    period: 'Apr 2026 – Present',
    location: 'Irving, TX',
    description: [
      'Architected an IoT pipeline using smart scales and OpenCV/PyTorch for real-time waste classification',
      'Fine-tuned a small VLM using HuggingFace and LoRA, reducing inference latency by 80%',
      'Developed a pipeline to autonomously retrain an X3D-S model once data volume crossed a prescribed threshold',
      'Formulated a NumPy linear solver to reverse-engineer dish compositions from supply weights',
    ],
    skills: ['Python', 'PyTorch', 'OpenCV', 'HuggingFace', 'LoRA', 'AWS'],
    color: '#34D399',
    logo: logoParcera,
    logoBg: '#FFFFFF',
  },
  {
    id: 'longhorn',
    company: 'Longhorn Life Sciences',
    role: 'Software Engineer — Mobile & Full Stack',
    period: 'Feb 2026 – Apr 2026',
    location: 'Austin, TX',
    description: [
      'Developed a React Native app enabling nurses to manage patient wound images and information via Firebase',
      'Engineered parallel Firestore reads and atomic writes, cutting API round-trips by 40%, preventing data races',
      'Built an in-memory pagination system for Storage IDs, slashing redundant image network fetches by 60%+',
      'Deployed event-driven Firebase Cloud Functions for push notifications, eliminating client polling overhead',
    ],
    skills: ['React Native', 'Firebase', 'TypeScript', 'Node.js'],
    color: '#A78BFA',
    logo: logoLLS,
    logoBg: '#FFFFFF',
    mediaUrl: 'https://www.youtube.com/watch?v=V6Gfiujeuh0&t=7727s',
  },
]
