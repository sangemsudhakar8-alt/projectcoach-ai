import { SquareTerminal } from 'lucide-react'
import { Link } from 'react-router-dom'

interface LogoProps {
  href?: string
  onClick?: () => void
}

export function Logo({ href = '#top', onClick }: LogoProps) {
  const inner = (
    <>
      <span className="logo__mark" aria-hidden="true">
        <SquareTerminal size={20} strokeWidth={1.75} />
      </span>
      <span className="logo__text">ProjectCoach AI</span>
    </>
  )
  const label = 'ProjectCoach AI home'
  return href.startsWith('/') ? (
    <Link to={href} className="logo" onClick={onClick} aria-label={label}>{inner}</Link>
  ) : (
    <a href={href} className="logo" onClick={onClick} aria-label={label}>{inner}</a>
  )
}
