import { useState } from 'react'
import { Folder } from 'lucide-react'
import { LEVEL_OPTIONS, TELEMETRY, type LevelKey } from '../../data/landing'

export function ReadinessPanel() {
  const [level, setLevel] = useState<LevelKey>('intermediate')
  const data = TELEMETRY[level]

  return (
    <article id="analysis-report" className="panel" aria-label="Sample analysis report">
      <header className="panel__header">
        <div className="panel__file">
          <Folder size={20} strokeWidth={1.75} className="panel__file-icon" aria-hidden="true" />
          <div>
            <h2 className="panel__title">CampusPlacementPortal.zip</h2>
            <p className="panel__meta">42 files · React + TS + Express</p>
          </div>
        </div>
        <span className="panel__status">Live Telemetry</span>
      </header>

      <div className="panel__switcher">
        <span className="panel__switcher-label" id="level-switch-label">Readiness by layer</span>
        <div className="segmented" role="group" aria-labelledby="level-switch-label">
          {LEVEL_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`segmented__btn${level === opt.key ? ' is-active' : ''}`}
              aria-pressed={level === opt.key}
              aria-label={`Preview ${opt.label} level`}
              onClick={() => setLevel(opt.key)}
            >
              {opt.short}
            </button>
          ))}
        </div>
      </div>

      <div className="telemetry" aria-live="polite">
        <div className="telemetry__top">
          <span className="telemetry__title">{data.title}</span>
          <span className="telemetry__score">{data.score}%</span>
        </div>
        {data.bars.map((bar) => (
          <div key={bar.label} className="bar">
            <div className="bar__row">
              <span className="bar__label">{bar.label}</span>
              <span className="bar__value">{bar.value}%</span>
            </div>
            <div
              className="bar__track"
              role="progressbar"
              aria-label={bar.label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={bar.value}
            >
              <div className={`bar__fill bar__fill--${bar.tone}`} style={{ width: `${bar.value}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="question">
        <div className="question__row">
          <span className="question__file">{data.file}</span>
          <span className="question__tag">AI-generated practice</span>
        </div>
        <p className="question__text">{data.question}</p>
      </div>

      <footer className="panel__footer">
        <span>{data.mappedQuestions} questions mapped to {data.mappedFiles} files</span>
        <a href="#analysis-report" className="panel__link">Explore report →</a>
      </footer>
    </article>
  )
}
