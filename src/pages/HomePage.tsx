import { Link } from 'react-router-dom'
import { components } from '../content/components'
import { foundations } from '../content/foundations'
import { patterns } from '../content/patterns'
import { principles } from '../content/principles'

export function HomePage() {
  return (
    <div>
      <section className="home-hero">
        <h1 className="home-hero__brand">Skyline</h1>
        <p className="home-hero__sub">
          HighLevel’s mobile design system — principles, foundations, components, and patterns.
        </p>
        <div className="home-cta">
          <Link className="primary" to="/principles">
            System principles
          </Link>
          <Link className="secondary" to="/components">
            Browse components
          </Link>
        </div>
      </section>

      <section className="docs-section">
        <div className="home-stats">
          <div>
            <strong>{principles.length}</strong>
            <span>Principles</span>
          </div>
          <div>
            <strong>{foundations.length}</strong>
            <span>Foundations</span>
          </div>
          <div>
            <strong>{components.length}</strong>
            <span>Components</span>
          </div>
          <div>
            <strong>{patterns.length}</strong>
            <span>Patterns</span>
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Explore</h2>
        <div className="docs-grid docs-grid--2">
          <Link className="docs-card" to="/principles">
            <div className="docs-card__num">Principles</div>
            <h3>System principles</h3>
            <p>Six rules behind every Skyline guide, component, and screen.</p>
          </Link>
          <Link className="docs-card" to="/foundations">
            <div className="docs-card__num">Foundations</div>
            <h3>Design language</h3>
            <p>Colour, type, spacing, radius, elevation, icons, motion, and more.</p>
          </Link>
          <Link className="docs-card" to="/components">
            <div className="docs-card__num">Components</div>
            <h3>Component catalog</h3>
            <p>Atoms, controls, composites, and pickers with live UI examples.</p>
          </Link>
          <Link className="docs-card" to="/patterns">
            <div className="docs-card__num">Patterns</div>
            <h3>Decisions & patterns</h3>
            <p>Which component when — feedback, overlays, forms, navigation, share.</p>
          </Link>
        </div>
      </section>
    </div>
  )
}
