import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { topNav } from '../content/nav'

const themes = [
  { id: 'highrise-light', label: 'HR Light' },
  { id: 'highrise-dark', label: 'HR Dark' },
  { id: 'leadconnector-light', label: 'LC Light' },
  { id: 'leadconnector-dark', label: 'LC Dark' },
]

type Props = {
  theme: string
  onTheme: (theme: string) => void
  onMenu: () => void
  onSearch: () => void
}

export function TopBar({ theme, onTheme, onMenu, onSearch }: Props) {
  const [open, setOpen] = useState(false)
  const current = themes.find((t) => t.id === theme) ?? themes[0]

  return (
    <header className="base-top">
      <div className="base-top__left">
        <button type="button" className="base-top__menu" aria-label="Open navigation" onClick={onMenu}>
          ☰
        </button>
        <Link to="/" className="base-top__brand" aria-label="Skyline home">
          <span className="base-top__mark" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 1.5L16.5 9L9 16.5L1.5 9L9 1.5Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M9 4V14" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
          <span>Skyline</span>
        </Link>

        <div className="base-theme">
          <button
            type="button"
            className="base-theme__btn"
            aria-expanded={open}
            aria-haspopup="listbox"
            onClick={() => setOpen((v) => !v)}
          >
            {current.label}
            <span aria-hidden>▾</span>
          </button>
          {open && (
            <ul className="base-theme__menu" role="listbox">
              {themes.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={t.id === theme}
                    onClick={() => {
                      onTheme(t.id)
                      setOpen(false)
                    }}
                  >
                    {t.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <nav className="base-top__nav" aria-label="Primary">
        {topNav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => (isActive ? 'is-active' : undefined)}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button type="button" className="base-top__search" onClick={onSearch}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11 11L14.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        Search
      </button>
    </header>
  )
}
