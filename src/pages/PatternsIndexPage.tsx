import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CatalogPreview } from '../components/CatalogPreview'
import { patternExamples } from '../content/examples/patterns'
import { patterns } from '../content/patterns'

const tabs = ['all', 'decision', 'pattern'] as const

export function PatternsIndexPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('all')
  const list = useMemo(
    () => (tab === 'all' ? patterns : patterns.filter((p) => p.kind === tab)),
    [tab],
  )

  return (
    <div>
      <h1 className="docs-h1">Patterns</h1>
      <p className="docs-lead">
        Decision guides and screen patterns — which component when, and how common flows should
        behave.
      </p>

      <div className="base-tabs" role="tablist">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            className={tab === t ? 'is-active' : undefined}
            onClick={() => setTab(t)}
          >
            {t === 'all' ? 'All' : t === 'decision' ? 'Decisions' : 'Patterns'}
          </button>
        ))}
      </div>

      <div className="catalog-grid">
        {list.map((p) => {
          const ex = patternExamples[p.slug]?.[0]
          return (
            <Link className="catalog-card" key={p.slug} to={`/patterns/${p.slug}`}>
              <div
                className={`catalog-card__preview${ex?.phone ? ' catalog-card__preview--phone' : ''}`}
              >
                <CatalogPreview example={ex} fallback={p.name} />
              </div>
              <div className="catalog-card__name">{p.name.split(':')[0]}</div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
