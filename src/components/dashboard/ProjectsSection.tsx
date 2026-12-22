import { Link } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import {
  COMPACT_PROJECT,
  FEATURED_PROJECT,
  FILE_STATUS_LABEL,
} from '../../data/dashboard'

/** Report/quiz/interview pages aren't designed yet, so these are inert for now. */
const SOON = 'Available once analysis is connected'

export function ProjectsSection() {
  const p = FEATURED_PROJECT
  return (
    <section className="projects" aria-labelledby="projects-title">
      <div className="projects__head">
        <h2 id="projects-title" className="dash-h2">Your analyzed projects</h2>
        <Link to={ROUTES.upload} className="projects__new">+ New ZIP upload</Link>
      </div>

      <article className="project-card">
        <div className="project-card__top">
          <div>
            <h3 className="project-card__name">{p.name}</h3>
            <p className="project-card__stack">{p.stack}</p>
          </div>
          <span className="status-pill">{p.status}</span>
        </div>
        <p className="project-card__summary">{p.summary}</p>

        <div className="explorer">
          <div className="explorer__head">
            <span>Key indexed files</span>
            <span className="explorer__hot">{p.hotspots} hotspots</span>
          </div>
          {p.files.map((f, i) => (
            <div key={f.path} className="explorer__row">
              <span className={`explorer__file${i === 0 ? ' is-accent' : ''}`}>{f.path}</span>
              <span className={`explorer__status explorer__status--${f.status}`}>
                {FILE_STATUS_LABEL[f.status]}
              </span>
            </div>
          ))}
        </div>

        <div className="project-card__actions">
          <button type="button" className="chip-btn chip-btn--primary" title={SOON}>Open Analysis Report</button>
          <button type="button" className="chip-btn" title={SOON}>Start Mock Interview</button>
        </div>
      </article>

      <article className="strip">
        <div>
          <p className="strip__title">
            <span className="strip__name">{COMPACT_PROJECT.name}</span>
            <span className="strip__meta">{COMPACT_PROJECT.meta}</span>
          </p>
          <p className="strip__meta">{COMPACT_PROJECT.stack}</p>
        </div>
        <div className="strip__actions">
          <button type="button" className="chip-btn" title={SOON}>Open Report</button>
          <button type="button" className="chip-btn" title={SOON}>Quiz</button>
        </div>
      </article>
    </section>
  )
}
