import { FileText, LayoutDashboard } from 'lucide-react'
import { ROUTES } from '../../config/routes'
import { Button } from '../ui/Button'
import { ReadinessPanel } from './ReadinessPanel'

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__grid">
        <div className="hero__copy">
          <div className="hero__badges">
            <span className="pill">
              <span className="pill__dot" aria-hidden="true" />
              JS &amp; TypeScript ZIP Intelligence
            </span>
            <span className="hero__edition">EDITION 2026 · PLACEMENT &amp; VIVA PREP</span>
          </div>

          <h1 id="hero-title" className="hero__title">
            Stop memorizing<br className="br-desktop" /> scripts. Defend your<br className="br-desktop" /> own architecture.
          </h1>

          <p className="hero__lead">
            Upload your project as a ZIP archive. ProjectCoach AI inspects your actual TypeScript and
            JavaScript files, explains every layer at your depth, and runs mock interviews grounded
            strictly in your code.
          </p>

          <div className="hero__cta">
            <Button href={ROUTES.upload} variant="primary" icon={<FileText size={20} strokeWidth={1.75} />}>
              Analyze a Project ZIP
            </Button>
            <Button href={ROUTES.dashboard} variant="secondary" icon={<LayoutDashboard size={20} strokeWidth={1.75} />}>
              Open Sample Dashboard
            </Button>
          </div>

          <div className="proof">
            <div className="proof__card proof__card--accent">
              <p className="proof__big">3 Depth</p>
              <p className="proof__small">Beginner, Intermediate &amp; Advanced tracks</p>
            </div>
            <div className="proof__card proof__card--tonal">
              <p className="proof__title">100% AST-Grounded</p>
              <p className="proof__text">
                Every explanation and AI-generated practice question maps to real files in your ZIP—zero
                invented stacks.
              </p>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <ReadinessPanel />
        </div>
      </div>
    </section>
  )
}
