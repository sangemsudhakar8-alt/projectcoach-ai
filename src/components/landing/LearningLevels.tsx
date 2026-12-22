import { LEVEL_CARDS } from '../../data/landing'
import { SectionHeading } from '../ui/SectionHeading'

export function LearningLevels() {
  return (
    <section id="learning-levels" className="levels" aria-labelledby="levels-title">
      <div className="section container">
        <SectionHeading
          id="levels-title"
          title="Three depth levels for every file"
          description="Start simple for a college viva, or drill into system trade-offs for product-company rounds."
        />
        <div className="levels__grid">
          {LEVEL_CARDS.map((card) => (
            <article
              key={card.key}
              className={`card level${card.featured ? ' level--featured' : ''}`}
            >
              <span className={`badge badge--${card.key}`}>{card.badge}</span>
              <h3 className="level__title">{card.title}</h3>
              <p className="card__text">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
