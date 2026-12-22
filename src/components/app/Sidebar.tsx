import { LogOut } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { CURRENT_USER } from '../../data/user'
import { SIDE_NAV } from '../../data/navigation'
import { Logo } from '../landing/Logo'

interface SidebarProps {
  open: boolean
  onNavigate: () => void
}

export function Sidebar({ open, onNavigate }: SidebarProps) {
  return (
    <aside className={`sidebar${open ? ' is-open' : ''}`} aria-label="Workspace">
      <div className="sidebar__top">
        <div className="sidebar__brand">
          <Logo href={ROUTES.home} onClick={onNavigate} />
        </div>
        <nav className="sidebar__nav" aria-label="Workspace navigation">
          {SIDE_NAV.map(({ label, icon: Icon, to }) =>
            to ? (
              <NavLink
                key={label}
                to={to}
                onClick={onNavigate}
                className={({ isActive }) => `side-link${isActive ? ' is-active' : ''}`}
              >
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ) : (
              <button
                key={label}
                type="button"
                className="side-link"
                disabled
                title="Coming soon"
              >
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ),
          )}
        </nav>
      </div>

      <div className="sidebar__profile">
        <div className="sidebar__user">
          <span className="avatar" aria-hidden="true">{CURRENT_USER.initials}</span>
          <div className="sidebar__user-text">
            <p className="sidebar__user-name">{CURRENT_USER.name}</p>
            <p className="sidebar__user-sub">{CURRENT_USER.subtitle}</p>
          </div>
        </div>
        <Link to={ROUTES.signIn} className="sidebar__signout" aria-label="Sign out">
          <LogOut size={20} strokeWidth={1.75} />
        </Link>
      </div>
    </aside>
  )
}
