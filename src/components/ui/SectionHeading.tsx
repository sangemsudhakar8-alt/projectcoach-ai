import type { ReactNode } from 'react'

interface SectionHeadingProps {
  id?: string
  title: ReactNode
  description?: ReactNode
}

export function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2 id={id} className="section-heading__title">{title}</h2>
      {description ? <p className="section-heading__text">{description}</p> : null}
    </div>
  )
}
