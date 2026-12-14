import { ExampleGallery } from '../components/ExampleGallery'
import { principleExamples } from '../content/examples/principles'
import { principles, principlesIntro } from '../content/principles'

export function PrinciplesPage() {
  return (
    <div>
      <p className="docs-eyebrow">Principles & how we work</p>
      <h1 className="docs-h1">Design principles</h1>
      <p className="docs-lead">{principlesIntro}</p>
      <div className="docs-meta">
        <span className="docs-chip">Status · Proposed</span>
        <span className="docs-chip">Last reviewed · 10 Dec 2026</span>
        <span className="docs-chip">Applies to · every guide, component and screen</span>
      </div>

      <div className="demo-stack" style={{ gap: 32 }}>
        {principles.map((p) => (
          <section key={p.number} className="docs-section" style={{ margin: 0 }}>
            <article className="docs-card" style={{ marginBottom: 12 }}>
              <div className="docs-card__num">{p.number}</div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <div className="docs-card__example">{p.example}</div>
            </article>
            <ExampleGallery examples={principleExamples[p.number] ?? []} />
          </section>
        ))}
      </div>
    </div>
  )
}
