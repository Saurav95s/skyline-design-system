import { Link } from 'react-router-dom'
import { FoundationCover } from '../content/foundationCovers'
import { foundations } from '../content/foundations'

export function FoundationsIndexPage() {
  return (
    <div>
      <h1 className="docs-h1">Foundations</h1>
      <p className="docs-lead">
        Design language for Skyline — colour, typography, spacing, radius, elevation, icons, motion,
        screen anatomy, and tablet layouts.
      </p>

      <Link className="docs-card token-ref-card" to="/foundations/colour-tokens">
        <div className="docs-card__num">Reference</div>
        <h3>Colour tokens</h3>
        <p>Live semantic colour tokens — surfaces, roles, states, and decorative hues. Updates with the theme switcher.</p>
      </Link>

      <div className="catalog-grid">
        {foundations.map((f) => (
          <Link className="catalog-card" key={f.slug} to={`/foundations/${f.slug}`}>
            <div className="catalog-card__preview catalog-card__preview--cover">
              <FoundationCover slug={f.slug} name={f.name} />
            </div>
            <div className="catalog-card__name">{f.name}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
