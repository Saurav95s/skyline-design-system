import { Link, useParams } from 'react-router-dom'
import { ExampleGallery } from '../components/ExampleGallery'
import { patternExamples } from '../content/examples/patterns'
import { getPattern, patterns } from '../content/patterns'

export function PatternPage() {
  const { slug } = useParams()
  const doc = getPattern(slug ?? '')

  if (!doc) {
    return (
      <div>
        <h1 className="docs-h1">Not found</h1>
        <Link to="/patterns/feedback">Go to Feedback</Link>
      </div>
    )
  }

  const examples = patternExamples[doc.slug] ?? []

  return (
    <div>
      <p className="docs-eyebrow">{doc.kind === 'decision' ? 'Decision guide' : 'Pattern'}</p>
      <h1 className="docs-h1">{doc.name}</h1>
      <p className="docs-lead">{doc.summary}</p>
      <div className="docs-meta">
        <span className="docs-chip">Figma · {doc.figmaNodeId}</span>
        <span className="docs-chip">Branch · Decisions & Patterns</span>
      </div>

      {examples.length > 0 && (
        <section className="docs-section">
          <h2>UI examples</h2>
          <ExampleGallery examples={examples} />
        </section>
      )}

      {doc.rows && (
        <section className="docs-section">
          <h2>When to use what</h2>
          <table className="docs-table">
            <thead>
              <tr>
                <th>Need</th>
                <th>Use</th>
              </tr>
            </thead>
            <tbody>
              {doc.rows.map((row) => (
                <tr key={row.need}>
                  <td>{row.need}</td>
                  <td>
                    <strong>{row.use}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="docs-section">
        <h2>Rules</h2>
        <ul className="docs-list">
          {doc.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="docs-section">
        <h2>Related guides</h2>
        <div className="docs-grid docs-grid--2">
          {patterns
            .filter((p) => p.slug !== doc.slug)
            .slice(0, 4)
            .map((p) => (
              <Link className="docs-card" key={p.slug} to={`/patterns/${p.slug}`}>
                <div className="docs-card__num">{p.kind}</div>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
              </Link>
            ))}
        </div>
      </section>
    </div>
  )
}
