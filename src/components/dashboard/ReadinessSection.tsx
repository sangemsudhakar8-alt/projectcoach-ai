import { NEXT_TOPICS, READINESS_BREAKDOWN } from '../../data/dashboard'

export function ReadinessSection() {
  return (
    <aside className="readiness" aria-labelledby="readiness-title">
      <h2 id="readiness-title" className="dash-h2">Readiness breakdown</h2>

      <div className="readiness__card">
        {READINESS_BREAKDOWN.map((m) => (
          <div key={m.label} className="metric">
            <div className="metric__row">
              <span className="metric__label">{m.label}</span>
              <span className={`metric__value metric__value--${m.tone}`}>{m.value}%</span>
            </div>
            <div
              className="meter"
              role="progressbar"
              aria-label={m.label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={m.value}
            >
              <div className={`meter__fill meter__fill--${m.tone}`} style={{ width: `${m.value}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="topics">
        <div className="topics__head">
          <h3 className="topics__title">Recommended next topics</h3>
          <span className="topics__count">{NEXT_TOPICS.length} weak areas</span>
        </div>
        <ul className="topics__list">
          {NEXT_TOPICS.map((t) => (
            <li key={t}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 5l5 3-5 3z" fill="#a83e25" />
              </svg>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
