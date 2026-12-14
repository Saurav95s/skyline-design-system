import { useEffect, useLayoutEffect, useRef } from 'react'
import type { ExampleBlock } from './ExampleGallery'

type Props = {
  example?: ExampleBlock
  /** Compact HTML for catalog thumbs (preferred over full examples) */
  html?: string
  fallback?: string
}

/**
 * Scales kit HTML to fit the card.
 * Uses top-left origin + a sized shell so transform doesn’t leave empty
 * layout space that causes cropping / off-center thumbs.
 */
function FitScale({ html }: { html: string }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = innerRef.current
    if (!root) return
    window.Skyline?.hydrate?.(root)
  }, [html])

  useLayoutEffect(() => {
    const frame = frameRef.current
    const shell = shellRef.current
    const inner = innerRef.current
    if (!frame || !shell || !inner) return

    const fit = () => {
      inner.style.transform = 'none'
      shell.style.width = 'auto'
      shell.style.height = 'auto'

      const availW = Math.max(0, frame.clientWidth)
      const availH = Math.max(0, frame.clientHeight)
      const needW = Math.max(inner.scrollWidth, inner.offsetWidth, 1)
      const needH = Math.max(inner.scrollHeight, inner.offsetHeight, 1)
      if (!availW || !availH) return

      const scale = Math.min(1, availW / needW, availH / needH)
      shell.style.width = `${needW * scale}px`
      shell.style.height = `${needH * scale}px`
      inner.style.transform = `scale(${scale})`
    }

    fit()
    const t1 = window.setTimeout(fit, 40)
    const t2 = window.setTimeout(fit, 200)
    const ro = new ResizeObserver(fit)
    ro.observe(frame)
    ro.observe(inner)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      ro.disconnect()
    }
  }, [html])

  return (
    <div className="catalog-fit" ref={frameRef}>
      <div className="catalog-fit__shell" ref={shellRef}>
        <div
          className="catalog-fit__inner"
          ref={innerRef}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  )
}

export function CatalogPreview({ example, html, fallback = '' }: Props) {
  const phoneHtml = example?.phone ? example.html : undefined
  const content = html ?? (!example?.phone ? example?.html : undefined)

  const phoneRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = phoneRef.current
    if (!root || !phoneHtml) return
    window.Skyline?.hydrate?.(root)
  }, [phoneHtml])

  if (phoneHtml) {
    return (
      <div
        className="catalog-phone"
        ref={phoneRef}
        dangerouslySetInnerHTML={{ __html: phoneHtml }}
      />
    )
  }

  if (content) {
    return <FitScale html={content} />
  }

  return <strong style={{ fontSize: 16 }}>{fallback}</strong>
}
