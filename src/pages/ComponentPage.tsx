import { Link, useParams } from 'react-router-dom'
import { ExampleGallery } from '../components/ExampleGallery'
import {
  categoryLabels,
  componentsByCategory,
  getComponent,
  type ComponentCategory,
} from '../content/components'
import { getComponentExamples } from '../content/examples/components'

export function ComponentPage() {
  const { slug } = useParams()
  const doc = getComponent(slug ?? '')

  if (!doc) {
    return (
      <div>
        <h1 className="docs-h1">Not found</h1>
        <Link to="/components/button">Go to Button</Link>
      </div>
    )
  }

  const siblings = componentsByCategory(doc.category as ComponentCategory)
  const examples = getComponentExamples(doc.slug, doc.preview)

  return (
    <div>
      <p className="docs-eyebrow">{categoryLabels[doc.category]}</p>
      <h1 className="docs-h1">{doc.name}</h1>
      <p className="docs-lead">{doc.description}</p>
      <div className="docs-meta">
        <span className="docs-chip">Figma page · {doc.figmaPageId}</span>
        <span className="docs-chip">Sky-test · Docs frame</span>
      </div>

      <section className="docs-section">
        <h2>UI examples</h2>
        <ExampleGallery examples={examples} />
      </section>

      <section className="docs-section">
        <h2>Usage</h2>
        <pre className="docs-code">{doc.code}</pre>
      </section>

      {doc.props && (
        <section className="docs-section">
          <h2>Properties</h2>
          <table className="docs-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Values</th>
              </tr>
            </thead>
            <tbody>
              {doc.props.map((p) => (
                <tr key={p.name}>
                  <td>{p.name}</td>
                  <td>{p.values}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="docs-section">
        <h2>More in {categoryLabels[doc.category]}</h2>
        <div className="docs-grid docs-grid--3">
          {siblings
            .filter((c) => c.slug !== doc.slug)
            .map((c) => (
              <Link className="docs-card" key={c.slug} to={`/components/${c.slug}`}>
                <h3>{c.name}</h3>
                <p>{c.description.slice(0, 80)}…</p>
              </Link>
            ))}
        </div>
      </section>
    </div>
  )
}
