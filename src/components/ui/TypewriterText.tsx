import { useTypewriter } from '@/hooks/useTypewriter'

interface TypewriterTextProps {
  roles: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
}

export default function TypewriterText({ roles, typingSpeed, deletingSpeed, pauseDuration }: TypewriterTextProps) {
  const { displayText } = useTypewriter({ roles, typingSpeed, deletingSpeed, pauseDuration })

  return (
    <span>
      <span className="text-gradient">{displayText}</span>
      <span className="inline-block w-0.5 h-8 ml-1 bg-blue-400 align-middle animate-cursor-blink" />
    </span>
  )
}
