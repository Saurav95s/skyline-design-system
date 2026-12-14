import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CatalogPreview } from '../components/CatalogPreview'
import {
  categoryLabels,
  components,
  type ComponentCategory,
} from '../content/components'
import { getComponentExamples } from '../content/examples/components'

const categories: Array<ComponentCategory | 'all'> = [
  'all',
  'atoms',
  'controls',
  'composites',
  'pickers',
]

export function ComponentsIndexPage() {
  const [tab, setTab] = useState<(typeof categories)[number]>('all')

  const list = useMemo(
    () => (tab === 'all' ? components : components.filter((c) => c.category === tab)),
    [tab],
  )

  return (
    <div>
      <h1 className="docs-h1">Components</h1>
      <p className="docs-lead">
        Browse Skyline’s component catalog: atoms, form controls, composites, and pickers — with live
        UI examples from the library.
      </p>

      <div className="base-tabs" role="tablist" aria-label="Component categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={tab === cat}
            className={tab === cat ? 'is-active' : undefined}
            onClick={() => setTab(cat)}
          >
            {cat === 'all' ? 'All' : categoryLabels[cat]}
          </button>
        ))}
      </div>

      <div className="catalog-grid">
        {list.map((c) => {
          // Prefer compact catalog preview; fall back to first rich example
          const rich = getComponentExamples(c.slug, c.preview)[0]
          const thumbHtml = c.preview?.trim() || rich?.html
          return (
            <Link className="catalog-card" key={c.slug} to={`/components/${c.slug}`}>
              <div className="catalog-card__preview">
                <CatalogPreview html={thumbHtml} fallback={c.name} />
              </div>
              <div className="catalog-card__name">{c.name}</div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
