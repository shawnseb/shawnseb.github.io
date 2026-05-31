export interface SkillCategory {
  label: string
  icon: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    label: 'Languages',
    icon: 'Code2',
    skills: ['Python', 'C/C++', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    label: 'Frontend',
    icon: 'Monitor',
    skills: ['React', 'React Native', 'Tailwind CSS', 'Framer Motion', 'HTML/CSS'],
  },
  {
    label: 'Backend & Cloud',
    icon: 'Server',
    skills: ['Node.js', 'Flask', 'Spring Boot', 'Firebase', 'AWS S3', 'DynamoDB', 'PostgreSQL'],
  },
  {
    label: 'AI / ML',
    icon: 'Brain',
    skills: ['PyTorch', 'OpenCV', 'YOLOv8', 'HuggingFace', 'LoRA', 'ROS2', 'OpenAI API'],
  },
]
