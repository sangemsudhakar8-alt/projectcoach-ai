import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'href'> {
  href: string
  variant?: 'primary' | 'secondary' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  icon?: ReactNode
  children: ReactNode
}

const isInternal = (href: string) => href.startsWith('/') && !href.startsWith('//')

export function Button({
  href,
  variant = 'primary',
  size = 'lg',
  icon,
  children,
  ...rest
}: ButtonProps) {
  const className = `btn btn--${variant} btn--${size}`
  const content = (
    <>
      {icon ? <span className="btn__icon" aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
    </>
  )

  if (isInternal(href)) {
    return (
      <Link to={href} className={className} {...rest}>
        {content}
      </Link>
    )
  }
  return (
    <a href={href} className={className} {...rest}>
      {content}
    </a>
  )
}
