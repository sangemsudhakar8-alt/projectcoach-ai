import { STEPS } from '../../data/landing'
import { SectionHeading } from '../ui/SectionHeading'

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section container" aria-labelledby="how-title">
      <SectionHeading
        id="how-title"
        title="From raw ZIP archive to interview confidence"
        description="Four structured steps turn code you built—or generated with AI tools—into concepts you can explain clearly."
      />
      <ol className="steps">
        {STEPS.map(({ title, description, icon: Icon, tone }) => (
          <li key={title} className="card step">
            <span className={`step__icon step__icon--${tone}`} aria-hidden="true">
              <Icon size={20} strokeWidth={1.75} />
            </span>
            <h3 className="card__title">{title}</h3>
            <p className="card__text">{description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
