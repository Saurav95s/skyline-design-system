import { useEffect, useRef } from 'react'
import { KitPreview } from './KitPreview'

export type ExampleBlock = {
  title: string
  caption?: string
  html: string
  plain?: boolean
  phone?: boolean
}

function HydratedHtml({ html, className }: { html: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    window.Skyline?.hydrate?.(root)
  }, [html])
  return <div ref={ref} className={className} dangerouslySetInnerHTML={{ __html: html }} />
}

type Props = {
  examples: ExampleBlock[]
}

export function ExampleGallery({ examples }: Props) {
  if (!examples.length) return null
  return (
    <div className="ex-gallery">
      {examples.map((ex) => (
        <article className="ex-block" key={ex.title}>
          <div className="ex-block__head">
            <h3>{ex.title}</h3>
            {ex.caption ? <span>{ex.caption}</span> : null}
          </div>
          {ex.phone ? (
            <div className="ex-block__body">
              <div className="ex-phone-wrap">
                <div className="ex-phone">
                  <HydratedHtml html={ex.html} />
                </div>
              </div>
            </div>
          ) : (
            <div className={ex.plain ? 'ex-block__body ex-block__body--plain' : undefined}>
              {ex.plain ? (
                <HydratedHtml html={ex.html} />
              ) : (
                <KitPreview html={ex.html} />
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  )
}
