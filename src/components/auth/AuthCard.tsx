import { useState, type FormEvent } from 'react'
import { CircleUser, Code, Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { CURRENT_USER } from '../../data/user'

export type AuthMode = 'signin' | 'signup'

const COPY: Record<AuthMode, { title: string; text: string; cta: string }> = {
  signin: {
    title: 'Welcome back',
    text: 'Sign in to continue reviewing your projects and interview readiness.',
    cta: 'Sign in to Dashboard',
  },
  signup: {
    title: 'Create your account',
    text: 'Start turning your projects into interview-ready talking points.',
    cta: 'Create account',
  },
}

export function AuthCard({ mode }: { mode: AuthMode }) {
  const navigate = useNavigate()
  // Pre-filled with the Figma demo values.
  const [email, setEmail] = useState(CURRENT_USER.email)
  const [password, setPassword] = useState('demo-password-2026')
  const [reveal, setReveal] = useState(false)
  const copy = COPY[mode]

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    // TODO: POST /api/auth/(login|register) once the Express backend exists.
    navigate(ROUTES.dashboard)
  }

  return (
    <article className="auth-card">
      <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
        <Link
          to={ROUTES.signIn}
          role="tab"
          aria-selected={mode === 'signin'}
          className={`auth-tab${mode === 'signin' ? ' is-active' : ''}`}
        >
          Sign in
        </Link>
        <Link
          to={ROUTES.signUp}
          role="tab"
          aria-selected={mode === 'signup'}
          className={`auth-tab${mode === 'signup' ? ' is-active' : ''}`}
        >
          Create account
        </Link>
      </div>

      <header className="auth-card__header">
        <h2 className="auth-card__title">{copy.title}</h2>
        <p className="auth-card__text">{copy.text}</p>
      </header>

      <form className="auth-form" onSubmit={onSubmit}>
        <label className="field">
          <span className="field__label">Email address</span>
          <span className="field__control">
            <Mail size={18} strokeWidth={1.75} className="field__icon" aria-hidden="true" />
            <input
              className="input input--icon"
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </span>
        </label>

        <div className="field">
          <span className="field__row">
            <label className="field__label" htmlFor="password">Password</label>
            {mode === 'signin' ? (
              <a href="#forgot" className="field__link" onClick={(e) => e.preventDefault()}>
                Forgot password?
              </a>
            ) : null}
          </span>
          <span className="field__control">
            <Lock size={18} strokeWidth={1.75} className="field__icon" aria-hidden="true" />
            <input
              id="password"
              className="input input--icon input--icon-right"
              type={reveal ? 'text' : 'password'}
              name="password"
              autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="field__reveal"
              aria-label={reveal ? 'Hide password' : 'Show password'}
              aria-pressed={reveal}
              onClick={() => setReveal((v) => !v)}
            >
              {reveal ? <EyeOff size={18} strokeWidth={1.75} /> : <Eye size={18} strokeWidth={1.75} />}
            </button>
          </span>
        </div>

        <button type="submit" className="btn btn--accent btn--lg btn--block">{copy.cta}</button>
      </form>

      <div className="auth-divider" role="separator"><span>or</span></div>

      <div className="auth-social">
        {/* TODO: wire to OAuth once the backend exists. */}
        <button type="button" className="auth-social__btn" onClick={() => navigate(ROUTES.dashboard)}>
          <CircleUser size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>Continue with Google</span>
        </button>
        <button type="button" className="auth-social__btn auth-social__btn--disabled" disabled>
          <Code size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>GitHub (Coming Soon)</span>
        </button>
      </div>
    </article>
  )
}
