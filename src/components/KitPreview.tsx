import { useEffect, useRef } from 'react'

type Props = {
  html: string
  canvas?: boolean
}

export function KitPreview({ html, canvas = true }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const sky = window.Skyline as { hydrate?: (el?: ParentNode) => void } | undefined
    sky?.hydrate?.(root)
  }, [html])

  return (
    <div
      ref={ref}
      className={`docs-preview${canvas ? ' docs-preview--canvas' : ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
