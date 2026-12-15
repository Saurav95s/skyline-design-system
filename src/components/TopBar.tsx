import { useEffect, useRef, useState } from 'react'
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
  query: string
  onQuery: (value: string) => void
}

function CubeMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M9 2.2L14.8 5.4V12.6L9 15.8L3.2 12.6V5.4L9 2.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M9 2.2V9.2M9 9.2L3.2 5.4M9 9.2L14.8 5.4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function TopBar({ theme, onTheme, onMenu, query, onQuery }: Props) {
  const [open, setOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const current = themes.find((t) => t.id === theme) ?? themes[0]
  const isDark = theme.endsWith('-dark')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const toggleLightDark = () => {
    const next = theme.replace(/-(light|dark)$/, isDark ? '-light' : '-dark')
    onTheme(next)
  }

  return (
    <header className="base-top">
      <div className="base-top__row base-top__row--primary">
        <div className="base-top__left">
          <button type="button" className="base-top__menu" aria-label="Open navigation" onClick={onMenu}>
            ☰
          </button>
          <Link to="/" className="base-top__brand" aria-label="Skyline home">
            <span className="base-top__mark" aria-hidden>
              <CubeMark />
            </span>
            <span>Skyline</span>
          </Link>

          <span className="base-top__sep" aria-hidden>
            /
          </span>

          <div className="base-theme">
            <button
              type="button"
              className="base-theme__btn"
              aria-expanded={open}
              aria-haspopup="listbox"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="base-theme__dot" aria-hidden />
              {current.label}
              <span className="base-theme__chev" aria-hidden>
                ▾
              </span>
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

          <span className="base-top__version">v2.4</span>
        </div>

        <div className="base-top__tools">
          <label className="base-top__searchfield">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M11 11L14.5 14.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search components, patterns..."
              aria-label="Search docs"
            />
            <kbd>⌘K</kbd>
          </label>

          <button
            type="button"
            className="base-top__appearance"
            aria-label={isDark ? 'Switch to light appearance' : 'Switch to dark appearance'}
            onClick={toggleLightDark}
          >
            {isDark ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M13.5 9.2A5.5 5.5 0 0 1 6.8 2.5 5.6 5.6 0 1 0 13.5 9.2Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <circle cx="8" cy="8" r="3.1" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.5 4.5M11.5 11.5L12.6 12.6M12.6 3.4L11.5 4.5M4.5 11.5L3.4 12.6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      <nav className="base-top__row base-top__row--nav" aria-label="Primary">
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
    </header>
  )
}
