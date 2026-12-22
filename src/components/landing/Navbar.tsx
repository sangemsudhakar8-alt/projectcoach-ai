import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ROUTES } from '../../config/routes'
import { NAV_ITEMS } from '../../data/landing'
import { useActiveSection } from '../../hooks/useActiveSection'
import { Button } from '../ui/Button'
import { Logo } from './Logo'

const SECTION_IDS = NAV_ITEMS.map((item) => item.sectionId)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Logo onClick={close} />

        <nav className="navbar__nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.sectionId}
              href={`#${item.sectionId}`}
              className={`navbar__link${active === item.sectionId ? ' is-active' : ''}`}
              aria-current={active === item.sectionId ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <Button href={ROUTES.signIn} variant="secondary" size="md">Sign in</Button>
          <Button href={ROUTES.upload} variant="primary" size="md">Upload Project ZIP</Button>
        </div>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div id="mobile-menu" className={`navbar__mobile${open ? ' is-open' : ''}`}>
        <div className="navbar__mobile-inner">
          <nav aria-label="Mobile primary" className="navbar__mobile-nav">
            {NAV_ITEMS.map((item) => (
              <a key={item.sectionId} href={`#${item.sectionId}`} onClick={close}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="navbar__mobile-actions">
            <Button href={ROUTES.signIn} variant="secondary" size="lg" onClick={close}>Sign in</Button>
            <Button href={ROUTES.upload} variant="primary" size="lg" onClick={close}>Upload Project ZIP</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
