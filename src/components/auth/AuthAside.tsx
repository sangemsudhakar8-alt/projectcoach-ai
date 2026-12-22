import { Layers, ShieldCheck } from 'lucide-react'
import { ROUTES } from '../../config/routes'
import { Logo } from '../landing/Logo'

export function AuthAside() {
  return (
    <aside className="auth__aside">
      <Logo href={ROUTES.home} />

      <div className="auth__editorial">
        <p className="auth__eyebrow">01 · PLACEMENT &amp; VIVA WORKSPACE</p>
        <h1 className="auth__title">
          Every file in your<br className="br-desktop" /> ZIP has a story.<br className="br-desktop" /> Know it cold.
        </h1>
        <p className="auth__lead">
          Sign in to inspect your project architecture, switch between Beginner, Intermediate, and
          Advanced explanations, and practise with AI mock interviewers grounded in your real code.
        </p>
        <div className="auth__features">
          <div className="auth__feature auth__feature--tonal">
            <ShieldCheck size={20} strokeWidth={1.75} className="auth__feature-icon" aria-hidden="true" />
            <p className="auth__feature-title">Private ZIP extraction</p>
            <p className="auth__feature-text">Zero frontend API key exposure.</p>
          </div>
          <div className="auth__feature auth__feature--accent">
            <Layers size={20} strokeWidth={1.75} aria-hidden="true" />
            <p className="auth__feature-title">3 Learning Levels</p>
            <p className="auth__feature-text">Viva basics to system trade-offs.</p>
          </div>
        </div>
      </div>

      <p className="auth__note">
        All interview prompts are AI-generated practice questions mapped to your uploaded source files.
      </p>
    </aside>
  )
}
