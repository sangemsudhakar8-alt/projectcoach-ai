import { Link } from 'react-router-dom'
import { ROUTES } from '../../config/routes'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <p className="footer__name">ProjectCoach AI</p>
          <p className="footer__note">
            All interview and quiz questions are AI-generated practice questions grounded in your
            uploaded source code.
          </p>
        </div>
        <nav className="footer__links" aria-label="Footer">
          <Link to={ROUTES.signIn}>Sign in</Link>
          <Link to={ROUTES.dashboard}>Dashboard</Link>
          <Link to={ROUTES.upload}>Upload ZIP</Link>
        </nav>
      </div>
    </footer>
  )
}
