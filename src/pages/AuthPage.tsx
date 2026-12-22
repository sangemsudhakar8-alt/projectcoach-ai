import { AuthAside } from '../components/auth/AuthAside'
import { AuthCard, type AuthMode } from '../components/auth/AuthCard'

export default function AuthPage({ mode }: { mode: AuthMode }) {
  return (
    <div className="auth">
      <AuthAside />
      <main className="auth__main">
        <AuthCard mode={mode} />
      </main>
    </div>
  )
}
