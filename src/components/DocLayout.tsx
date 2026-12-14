import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

const THEME_KEY = 'skyline-docs-theme'
const THEMES = new Set([
  'highrise-light',
  'highrise-dark',
  'leadconnector-light',
  'leadconnector-dark',
])

function readStoredTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored && THEMES.has(stored)) return stored
  } catch {
    /* ignore */
  }
  return document.documentElement.getAttribute('data-theme') || 'highrise-light'
}

export function DocLayout() {
  const [theme, setTheme] = useState(readStoredTheme)
  const [navOpen, setNavOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  useEffect(() => {
    setNavOpen(false)
  }, [pathname])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  const isCover = pathname === '/'

  return (
    <div className={`base-app${navOpen ? ' is-nav-open' : ''}${isCover ? ' is-cover' : ''}`}>
      <TopBar
        theme={theme}
        onTheme={setTheme}
        onMenu={() => setNavOpen((v) => !v)}
        onSearch={() => setSearchOpen(true)}
      />

      {searchOpen && (
        <div className="base-search" role="dialog" aria-label="Search">
          <div className="base-search__panel">
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter sidebar…"
              aria-label="Filter navigation"
            />
            <button type="button" onClick={() => { setSearchOpen(false); setQuery('') }}>
              Close
            </button>
          </div>
        </div>
      )}

      <div className="base-body">
        <Sidebar query={query} />
        {navOpen && (
          <div className="base-scrim" role="presentation" onClick={() => setNavOpen(false)} />
        )}
        <main className="base-main" onClick={() => setNavOpen(false)}>
          <div className="base-main__inner">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
