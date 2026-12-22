import { CircleCheck, ClipboardCheck, FolderOpen, Mic } from 'lucide-react'
import type { DashboardSummary } from '../../data/dashboard'

function Sparkline({ points }: { points: number[] }) {
  const step = 94 / (points.length - 1)
  const coords = points.map((y, i) => `${Math.round(i * step)},${y + 2}`)
  const last = coords[coords.length - 1].split(',')
  return (
    <svg className="sparkline" width="96" height="36" viewBox="0 0 96 36" fill="none" aria-hidden="true">
      <polyline points={coords.join(' ')} stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="3" fill="#fff" />
    </svg>
  )
}

export function KpiRow({ summary }: { summary: DashboardSummary }) {
  const { readiness, quiz, projectsAnalyzed, topics } = summary
  return (
    <section className="kpis" aria-label="Performance overview">
      <article className="kpi kpi--hero">
        <div className="kpi__top">
          <span className="kpi__label kpi__label--light">Mock Interview Readiness</span>
          <Mic size={22} strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div className="kpi__bottom">
          <div>
            <p className="kpi__score">
              <span className="kpi__score-num">{readiness.score}</span>
              <span className="kpi__score-max">/{readiness.max}</span>
            </p>
            <p className="kpi__caption kpi__caption--light">
              {readiness.benchmark}<br />· {readiness.delta}
            </p>
          </div>
          <Sparkline points={readiness.trend} />
        </div>
      </article>

      <article className="kpi kpi--quiz">
        <div className="kpi__top">
          <span className="kpi__label">Quiz Average</span>
          <ClipboardCheck size={20} strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div>
          <p className="kpi__big">{quiz.average}%</p>
          <p className="kpi__caption">{quiz.label}</p>
        </div>
        <div
          className="meter meter--thin"
          role="progressbar"
          aria-label="Quiz average"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={quiz.average}
        >
          <div className="meter__fill meter__fill--olive" style={{ width: `${quiz.average}%` }} />
        </div>
      </article>

      <div className="kpis__stack">
        <article className="kpi kpi--compact">
          <div className="kpi__compact-text">
            <span className="kpi__label-sm">Projects Analyzed</span>
            <span className="kpi__compact-value">{projectsAnalyzed}</span>
          </div>
          <FolderOpen size={22} strokeWidth={1.75} className="kpi__icon-rust" aria-hidden="true" />
        </article>
        <article className="kpi kpi--compact">
          <div className="kpi__compact-text">
            <span className="kpi__label-sm">Topics Mastered</span>
            <span className="kpi__compact-value">{topics.mastered}/{topics.total}</span>
          </div>
          <CircleCheck size={22} strokeWidth={1.75} className="kpi__icon-green" aria-hidden="true" />
        </article>
      </div>
    </section>
  )
}
