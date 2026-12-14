import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { colourTokenGroups, type ColourToken } from '../content/colourTokens'

const THEME_LABELS: Record<string, string> = {
  'highrise-light': 'HighRise Light',
  'highrise-dark': 'HighRise Dark',
  'leadconnector-light': 'LeadConnector Light',
  'leadconnector-dark': 'LeadConnector Dark',
}

function readTheme() {
  return document.documentElement.getAttribute('data-theme') || 'highrise-light'
}

function resolveToken(css: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(`--${css}`).trim()
}

function TokenSwatch({ token, value }: { token: ColourToken; value: string }) {
  const missing = !value
  return (
    <div className="token-swatch" title={token.note}>
      <div
        className="token-swatch__chip"
        style={
          missing
            ? { background: 'repeating-linear-gradient(-45deg, transparent, transparent 4px, var(--outline-default) 4px, var(--outline-default) 5px)' }
            : { background: `var(--${token.css})` }
        }
      />
      <div className="token-swatch__meta">
        <strong>{token.name}</strong>
        <code>{missing ? '—' : value}</code>
        {token.note ? <span>{token.note}</span> : null}
      </div>
    </div>
  )
}

export function ColourTokensPage() {
  const [theme, setTheme] = useState(readTheme)
  const [values, setValues] = useState<Record<string, string>>({})

  useEffect(() => {
    const sync = () => {
      const nextTheme = readTheme()
      setTheme(nextTheme)
      const next: Record<string, string> = {}
      for (const group of colourTokenGroups) {
        for (const token of group.tokens) {
          next[token.css] = resolveToken(token.css)
        }
      }
      setValues(next)
    }

    sync()
    const obs = new MutationObserver(sync)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])

  return (
    <div>
      <p className="docs-eyebrow">Foundations</p>
      <h1 className="docs-h1">Colour tokens</h1>
      <p className="docs-lead">
        Live semantic colour tokens from the Skyline kit. Values update with the theme switcher —
        currently <strong>{THEME_LABELS[theme] ?? theme}</strong>.
      </p>
      <div className="docs-meta">
        <span className="docs-chip">CSS · --token-name</span>
        <span className="docs-chip">{THEME_LABELS[theme] ?? theme}</span>
        <Link className="docs-chip docs-chip--link" to="/foundations/colour">
          Colour guide →
        </Link>
      </div>

      <nav className="token-toc" aria-label="Token groups">
        {colourTokenGroups.map((group) => (
          <a key={group.id} href={`#${group.id}`}>
            {group.title}
          </a>
        ))}
      </nav>

      {colourTokenGroups.map((group) => (
        <section className="docs-section" id={group.id} key={group.id}>
          <h2>{group.title}</h2>
          <p>{group.description}</p>
          <div className="token-swatch-grid">
            {group.tokens.map((token) => (
              <TokenSwatch key={token.css} token={token} value={values[token.css] ?? ''} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
