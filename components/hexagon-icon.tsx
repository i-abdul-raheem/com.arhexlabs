interface HexagonIconProps {
  className?: string
}

export function HexagonIcon({ className = "w-6 h-6" }: HexagonIconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M50 5L90 27.5V72.5L50 95L10 72.5V27.5L50 5Z" stroke="currentColor" strokeWidth="3" fill="none" />
      <path d="M50 20L75 35V65L50 80L25 65V35L50 20Z" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
      <circle cx="50" cy="50" r="8" fill="currentColor" />
    </svg>
  )
}
