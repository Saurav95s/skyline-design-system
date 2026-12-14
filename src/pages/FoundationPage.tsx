import { Link, useParams } from 'react-router-dom'
import { ExampleGallery } from '../components/ExampleGallery'
import { foundationExamples } from '../content/examples/foundations'
import { foundations, getFoundation } from '../content/foundations'

export function FoundationPage() {
  const { slug } = useParams()
  const doc = getFoundation(slug ?? '')

  if (!doc) {
    return (
      <div>
        <h1 className="docs-h1">Not found</h1>
        <p className="docs-lead">That foundation guide doesn’t exist.</p>
        <Link to="/foundations/colour">Go to Colour</Link>
      </div>
    )
  }

  const examples = foundationExamples[doc.slug] ?? []

  return (
    <div>
      <p className="docs-eyebrow">Foundations</p>
      <h1 className="docs-h1">{doc.name}</h1>
      <p className="docs-lead">{doc.summary}</p>
      <div className="docs-meta">
        <span className="docs-chip">Figma · {doc.figmaNodeId}</span>
        <span className="docs-chip">
          Branch · {doc.slug === 'tablet' ? 'Decisions & Patterns' : 'Foundations'}
        </span>
        {doc.slug === 'tablet' ? <span className="docs-chip">Status · Proposed</span> : null}
      </div>

      {examples.length > 0 && doc.slug !== 'radius' && doc.slug !== 'tablet' && (
        <section className="docs-section">
          <h2>UI examples</h2>
          <ExampleGallery examples={examples} />
        </section>
      )}

      {doc.tables?.map((table) => (
        <section className="docs-section" key={table.title}>
          <h2>{table.title}</h2>
          <table className="docs-table">
            <thead>
              <tr>
                {table.columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, i) => (
                    <td key={`${table.title}-${i}`}>{i === 0 ? <strong>{cell}</strong> : cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}

      <section className="docs-section">
        <h2>Rules</h2>
        {doc.rules.map((rule) => {
          const ruleExamples = examples.filter((ex) => ex.title === rule.title)
          return (
            <div className="docs-rule" key={rule.title}>
              <h3>{rule.title}</h3>
              <p>{rule.body}</p>
              {ruleExamples.length > 0 ? <ExampleGallery examples={ruleExamples} /> : null}
            </div>
          )
        })}
      </section>

      {examples.length > 0 &&
        doc.slug === 'radius' &&
        examples.some((ex) => !doc.rules.some((r) => r.title === ex.title)) && (
          <section className="docs-section">
            <h2>UI examples</h2>
            <ExampleGallery
              examples={examples.filter((ex) => !doc.rules.some((r) => r.title === ex.title))}
            />
          </section>
        )}

      {doc.tokens && (
        <section className="docs-section">
          <h2>Tokens</h2>
          {doc.slug === 'colour' ? (
            <>
              <p>
                Core roles below. For the full live set across all four themes, see{' '}
                <Link to="/foundations/colour-tokens">Colour tokens</Link>.
              </p>
              <div className="docs-swatch-grid">
                {doc.tokens.map((t) => (
                  <div className="docs-swatch" key={t.name}>
                    <div className="docs-swatch__chip" style={{ background: t.value }} />
                    <div className="docs-swatch__meta">
                      <strong>{t.name}</strong>
                      <span>{t.value}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 16 }}>
                <Link to="/foundations/colour-tokens">Browse all colour tokens →</Link>
              </p>
            </>
          ) : doc.slug === 'spacing' ? (
            <>
              <div className="docs-preview docs-preview--canvas">
                <div className="docs-space-row">
                  {doc.tokens.map((t) => (
                    <div className="docs-space-item" key={t.name}>
                      <i style={{ width: Number(t.value) * 2, height: Number(t.value) }} />
                      <span>
                        {t.name}
                        <br />
                        {t.value}px
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <table className="docs-table">
                <thead>
                  <tr>
                    <th>Token</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {doc.tokens.map((t) => (
                    <tr key={t.name}>
                      <td>
                        <code>{t.name}</code>
                      </td>
                      <td>{t.value}px</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : doc.slug === 'radius' ? (
            <>
              <div className="docs-preview docs-preview--canvas">
                <div className="docs-radius-row">
                  {doc.tokens
                    .filter((t) => t.value !== '9999')
                    .map((t) => (
                      <div
                        className="docs-radius-item"
                        key={t.name}
                        style={{ borderRadius: `${t.value}px` }}
                      >
                        {t.value}
                      </div>
                    ))}
                  <div className="docs-radius-item" style={{ borderRadius: 9999 }}>
                    full
                  </div>
                </div>
              </div>
              <table className="docs-table">
                <thead>
                  <tr>
                    <th>Token</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {doc.tokens.map((t) => (
                    <tr key={t.name}>
                      <td>
                        <code>{t.name}</code>
                      </td>
                      <td>{t.value === '9999' ? 'full' : `${t.value}px`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Value</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {doc.tokens.map((t) => (
                  <tr key={t.name}>
                    <td>
                      <code>{t.name}</code>
                    </td>
                    <td>{t.value}</td>
                    <td>{t.note ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}

      <section className="docs-section">
        <h2>All foundations</h2>
        <div className="docs-grid docs-grid--3">
          {foundations.map((f) => (
            <Link
              key={f.slug}
              className="docs-card"
              to={`/foundations/${f.slug}`}
              style={f.slug === doc.slug ? { borderColor: 'var(--accent-border-control)' } : undefined}
            >
              <h3>{f.name}</h3>
              <p>{f.summary.slice(0, 90)}…</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
