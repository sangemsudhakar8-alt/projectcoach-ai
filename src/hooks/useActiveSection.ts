import { useEffect, useState } from 'react'

/**
 * Returns the id of the section currently crossing the middle of the
 * viewport. `ids` should be a stable (module-level) array.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
        // At the very top of the page nothing should be highlighted
        if (window.scrollY < 120) setActive(null)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )

    const onScroll = () => {
      if (window.scrollY < 120) setActive(null)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    elements.forEach((el) => observer.observe(el))
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [ids])

  return active
}
