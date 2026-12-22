import { ROUTES } from '../../config/routes'
import { AUDIENCE } from '../../data/landing'
import { Button } from '../ui/Button'

export function Audience() {
  return (
    <section id="who-it-is-for" className="audience container" aria-labelledby="audience-title">
      <div className="audience__intro">
        <h2 id="audience-title" className="section-heading__title">
          Built for students and<br className="br-desktop" /> modern builders
        </h2>
        <p className="section-heading__text">
          Whether you are preparing for campus placements or reviewing AI-assisted code, you never
          have to bluff an architecture question again.
        </p>
        <div className="audience__cta">
          <Button href={ROUTES.signUp} variant="primary">Create Free Student Account</Button>
        </div>
      </div>

      <div className="audience__grid">
        {AUDIENCE.map((item) => (
          <article key={item.title} className="tile">
            <h3 className="card__title">{item.title}</h3>
            <p className="card__text">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
