export interface SkillCategory {
  label: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    label: 'Languages',
    skills: ['Python', 'C/C++', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    label: 'Frontend',
    skills: ['React', 'React Native', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    label: 'Backend & Cloud',
    skills: ['Node.js', 'Flask', 'Spring Boot', 'Firebase', 'AWS S3', 'DynamoDB', 'PostgreSQL'],
  },
  {
    label: 'AI / ML',
    skills: ['PyTorch', 'OpenCV', 'YOLOv8', 'HuggingFace', 'LoRA', 'ROS2', 'OpenAI API'],
  },
]
