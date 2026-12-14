import type { ReactNode } from 'react'

/**
 * Foundation catalog covers — editorial specimen diagrams.
 * Hairline strokes, restrained colour, one idea per tile.
 */

const ink = 'var(--content-default)'
const mute = 'var(--content-muted)'
const soft = 'var(--outline-default)'
const faint = 'var(--outline-default)'
const paper = 'var(--surface-default)'
const canvas = 'var(--surface-sunken)'
const accent = 'var(--accent-fill)'
const success = 'var(--success-fill)'
const warning = 'var(--warning-fill)'
const danger = 'var(--danger-fill)'
const info = 'var(--info-fill)'

type CoverProps = { title: string }

function Frame({ children, title }: { children: ReactNode; title: string }) {
  return (
    <svg
      className="foundation-cover"
      viewBox="0 0 200 140"
      width="200"
      height="140"
      role="img"
      aria-label={title}
      fill="none"
    >
      {children}
    </svg>
  )
}

/** Small caption under a specimen */
function Cap({
  x,
  y,
  children,
  anchor = 'start',
}: {
  x: number | string
  y: number | string
  children: string
  anchor?: 'start' | 'middle' | 'end'
}) {
  return (
    <text
      x={x}
      y={y}
      fill={mute}
      fontSize="9"
      fontFamily="var(--base-mono, ui-monospace, monospace)"
      letterSpacing="0.02em"
      textAnchor={anchor}
    >
      {children}
    </text>
  )
}

const covers: Record<string, (p: CoverProps) => ReactNode> = {
  colour: ({ title }) => (
    <Frame title={title}>
      <rect x="30" y="36" width="28" height="48" fill={accent} />
      <rect x="58" y="36" width="28" height="48" fill={success} />
      <rect x="86" y="36" width="28" height="48" fill={warning} />
      <rect x="114" y="36" width="28" height="48" fill={danger} />
      <rect x="142" y="36" width="28" height="48" fill={info} />
      <rect x="30" y="36" width="140" height="48" stroke={ink} strokeWidth="1" />
      <Cap x="44" y="102" anchor="middle">
        A
      </Cap>
      <Cap x="72" y="102" anchor="middle">
        S
      </Cap>
      <Cap x="100" y="102" anchor="middle">
        W
      </Cap>
      <Cap x="128" y="102" anchor="middle">
        D
      </Cap>
      <Cap x="156" y="102" anchor="middle">
        I
      </Cap>
      <Cap x="100" y="118" anchor="middle">
        role colours
      </Cap>
    </Frame>
  ),

  typography: ({ title }) => (
    <Frame title={title}>
      {/* Type specimen — real letterforms, not bars */}
      <text
        x="28"
        y="58"
        fill={ink}
        fontSize="36"
        fontFamily="var(--base-font, system-ui, sans-serif)"
        fontWeight="600"
        letterSpacing="-0.04em"
      >
        Aa
      </text>
      <text
        x="92"
        y="48"
        fill={ink}
        fontSize="11"
        fontFamily="var(--base-font, system-ui, sans-serif)"
        fontWeight="600"
      >
        Display / 600
      </text>
      <text
        x="92"
        y="64"
        fill={mute}
        fontSize="10"
        fontFamily="var(--base-font, system-ui, sans-serif)"
        fontWeight="400"
      >
        Body · 15 / 22
      </text>
      <text
        x="92"
        y="78"
        fill={mute}
        fontSize="8"
        fontFamily="var(--base-mono, ui-monospace, monospace)"
        letterSpacing="0.06em"
      >
        LABEL / 11
      </text>
      {/* Baseline rule */}
      <line x1="28" y1="92" x2="172" y2="92" stroke={soft} strokeWidth="1" />
      <Cap x="28" y="108">
        scale · weight · leading
      </Cap>
    </Frame>
  ),

  spacing: ({ title }) => (
    <Frame title={title}>
      {/* Stack with dimension callouts */}
      <rect x="48" y="28" width="104" height="24" fill={paper} stroke={ink} strokeWidth="1" />
      <rect x="48" y="68" width="104" height="24" fill={paper} stroke={ink} strokeWidth="1" />
      {/* Gap band */}
      <rect x="48" y="52" width="104" height="16" fill={accent} opacity="0.12" />
      {/* Dimension brackets on the gap */}
      <path
        d="M40 52h6M40 68h6M43 52v16"
        stroke={accent}
        strokeWidth="1"
        strokeLinecap="square"
      />
      <Cap x="28" y="62">
        16
      </Cap>
      {/* Outer margin ticks */}
      <path d="M48 28v-6h104v6" stroke={soft} strokeWidth="1" />
      <Cap x="88" y="20">
        104
      </Cap>
      <Cap x="100" y="116" anchor="middle">
        4 → 32
      </Cap>
    </Frame>
  ),

  radius: ({ title }) => (
    <Frame title={title}>
      {/* Progression of radii on equal cells */}
      <rect x="28" y="36" width="40" height="40" rx="0" fill={paper} stroke={ink} strokeWidth="1.25" />
      <rect x="80" y="36" width="40" height="40" rx="8" fill={paper} stroke={ink} strokeWidth="1.25" />
      <rect x="132" y="36" width="40" height="40" rx="20" fill={paper} stroke={ink} strokeWidth="1.25" />
      {/* Accent arc callout on middle */}
      <path
        d="M80 56a8 8 0 0 1 8-8"
        stroke={accent}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <Cap x="48" y="96" anchor="middle">
        0
      </Cap>
      <Cap x="100" y="96" anchor="middle">
        8
      </Cap>
      <Cap x="152" y="96" anchor="middle">
        full
      </Cap>
      <Cap x="100" y="116" anchor="middle">
        radius scale
      </Cap>
    </Frame>
  ),

  elevation: ({ title }) => (
    <Frame title={title}>
      <defs>
        <filter id="fc-elev" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor={ink} floodOpacity="0.18" />
        </filter>
      </defs>
      {/* Flat plane */}
      <rect x="28" y="58" width="56" height="36" rx="4" fill={paper} stroke={soft} strokeWidth="1" />
      <Cap x="44" y="110">
        level 0
      </Cap>
      {/* Raised plane */}
      <rect
        x="108"
        y="36"
        width="64"
        height="44"
        rx="4"
        fill={paper}
        stroke={soft}
        strokeWidth="1"
        filter="url(#fc-elev)"
      />
      <line x1="120" y1="52" x2="160" y2="52" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="120" y1="60" x2="148" y2="60" stroke={mute} strokeWidth="1.25" strokeLinecap="round" />
      <Cap x="124" y="110">
        raised
      </Cap>
    </Frame>
  ),

  icons: ({ title }) => (
    <Frame title={title}>
      {/* 24×24 optical grid of three glyphs */}
      <rect x="32" y="38" width="40" height="40" rx="2" stroke={faint} strokeWidth="1" strokeDasharray="2 2" />
      <rect x="80" y="38" width="40" height="40" rx="2" stroke={faint} strokeWidth="1" strokeDasharray="2 2" />
      <rect x="128" y="38" width="40" height="40" rx="2" stroke={faint} strokeWidth="1" strokeDasharray="2 2" />
      {/* chevron */}
      <path d="M46 52l6 6-6 6" stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* check */}
      <path d="M92 58l6 6 12-14" stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* close */}
      <path d="M140 50l16 16M156 50l-16 16" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
      <Cap x="52" y="96" anchor="middle">
        24
      </Cap>
      <Cap x="100" y="96" anchor="middle">
        24
      </Cap>
      <Cap x="148" y="96" anchor="middle">
        24
      </Cap>
      <Cap x="100" y="116" anchor="middle">
        1.5px · round
      </Cap>
    </Frame>
  ),

  accessibility: ({ title }) => (
    <Frame title={title}>
      {/* 44pt minimum target diagram */}
      <rect x="36" y="32" width="56" height="56" rx="4" fill={accent} opacity="0.1" stroke={accent} strokeWidth="1" />
      {/* Control centered in target */}
      <rect x="50" y="50" width="28" height="20" rx="10" fill={accent} />
      {/* Dimension */}
      <path d="M36 96h56M36 92v8M92 92v8" stroke={ink} strokeWidth="1" />
      <Cap x="54" y="110">
        44×44
      </Cap>
      {/* Contrast pair */}
      <rect x="116" y="40" width="48" height="20" fill={ink} />
      <rect x="124" y="46" width="20" height="8" fill={paper} />
      <rect x="116" y="68" width="48" height="20" fill={canvas} stroke={soft} strokeWidth="1" />
      <rect x="124" y="74" width="20" height="8" fill={mute} />
      <Cap x="116" y="110">
        contrast
      </Cap>
    </Frame>
  ),

  states: ({ title }) => (
    <Frame title={title}>
      {/* Single control across five states — one row */}
      {[
        { x: 22, label: 'rest', fill: accent, stroke: 'none' },
        { x: 56, label: 'hover', fill: accent, stroke: 'none', opacity: 0.85 },
        { x: 90, label: 'press', fill: accent, stroke: 'none', opacity: 0.7 },
        { x: 124, label: 'focus', fill: paper, stroke: accent },
        { x: 158, label: 'off', fill: soft, stroke: 'none', opacity: 0.45 },
      ].map((s) => (
        <g key={s.label}>
          {s.label === 'focus' && (
            <rect
              x={s.x - 3}
              y="45"
              width="26"
              height="26"
              rx="13"
              stroke={accent}
              strokeWidth="1.5"
              opacity="0.45"
            />
          )}
          <rect
            x={s.x}
            y="48"
            width="20"
            height="20"
            rx="10"
            fill={s.fill}
            stroke={s.stroke === 'none' ? undefined : s.stroke}
            strokeWidth={s.stroke === 'none' ? undefined : 1.5}
            opacity={s.opacity ?? 1}
          />
          <Cap x={s.x + 10} y="88" anchor="middle">
            {s.label}
          </Cap>
        </g>
      ))}
      <Cap x="100" y="112" anchor="middle">
        interaction states
      </Cap>
    </Frame>
  ),

  motion: ({ title }) => (
    <Frame title={title}>
      {/* Easing curve */}
      <rect x="28" y="28" width="100" height="72" stroke={soft} strokeWidth="1" />
      {/* Grid */}
      <line x1="28" y1="64" x2="128" y2="64" stroke={soft} strokeWidth="0.5" opacity="0.6" />
      <line x1="78" y1="28" x2="78" y2="100" stroke={soft} strokeWidth="0.5" opacity="0.6" />
      {/* Ease-out cubic-ish path */}
      <path
        d="M28 100C48 100 58 36 128 28"
        stroke={accent}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="28" cy="100" r="2.5" fill={ink} />
      <circle cx="128" cy="28" r="2.5" fill={ink} />
      {/* Duration marks */}
      <line x1="144" y1="36" x2="172" y2="36" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="144" y1="52" x2="164" y2="52" stroke={mute} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="144" y1="68" x2="156" y2="68" stroke={soft} strokeWidth="1.5" strokeLinecap="round" />
      <Cap x="144" y="48">
        240
      </Cap>
      <Cap x="144" y="64">
        160
      </Cap>
      <Cap x="144" y="80">
        80
      </Cap>
      <Cap x="78" y="118" anchor="middle">
        ease-out
      </Cap>
    </Frame>
  ),

  gradients: ({ title }) => (
    <Frame title={title}>
      <defs>
        <linearGradient id="fc-grad-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="100%" stopColor={info} />
        </linearGradient>
        <linearGradient id="fc-grad-b" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor={ink} />
          <stop offset="100%" stopColor={mute} stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Two disciplined gradients, not a glowing card */}
      <rect x="28" y="32" width="72" height="56" fill="url(#fc-grad-a)" />
      <rect x="28" y="32" width="72" height="56" stroke={ink} strokeWidth="1" />
      <rect x="112" y="32" width="60" height="56" fill="url(#fc-grad-b)" />
      <rect x="112" y="32" width="60" height="56" stroke={ink} strokeWidth="1" />
      {/* Angle marks */}
      <path d="M36 80l12-12" stroke={paper} strokeWidth="1" opacity="0.7" />
      <Cap x="28" y="106">
        135° brand
      </Cap>
      <Cap x="112" y="106">
        0° fade
      </Cap>
    </Frame>
  ),

  'screen-anatomy': ({ title }) => (
    <Frame title={title}>
      {/* Phone silhouette — thin chrome, labeled regions */}
      <rect x="68" y="16" width="64" height="108" rx="10" fill={paper} stroke={ink} strokeWidth="1.25" />
      {/* Status / header */}
      <rect x="76" y="26" width="48" height="10" fill={canvas} />
      <line x1="76" y1="42" x2="124" y2="42" stroke={soft} strokeWidth="1" />
      {/* Body */}
      <rect x="76" y="50" width="48" height="36" fill={canvas} />
      {/* CTA */}
      <rect x="76" y="94" width="48" height="12" rx="6" fill={accent} />
      {/* Home indicator */}
      <line x1="88" y1="114" x2="112" y2="114" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
      {/* Callouts */}
      <line x1="132" y1="31" x2="148" y2="31" stroke={mute} strokeWidth="1" />
      <Cap x="152" y="34">
        header
      </Cap>
      <line x1="132" y1="68" x2="148" y2="68" stroke={mute} strokeWidth="1" />
      <Cap x="152" y="71">
        body
      </Cap>
      <line x1="132" y1="100" x2="148" y2="100" stroke={mute} strokeWidth="1" />
      <Cap x="152" y="103">
        action
      </Cap>
    </Frame>
  ),

  tablet: ({ title }) => (
    <Frame title={title}>
      {/* Tablet landscape — list + detail + vertical island */}
      <rect x="28" y="28" width="144" height="84" rx="6" fill={paper} stroke={ink} strokeWidth="1.25" />
      {/* Vertical island */}
      <rect x="34" y="40" width="10" height="60" rx="5" fill={canvas} stroke={soft} strokeWidth="1" />
      <circle cx="39" cy="52" r="2" fill={accent} />
      <circle cx="39" cy="64" r="2" fill={mute} opacity="0.45" />
      <circle cx="39" cy="76" r="2" fill={mute} opacity="0.45" />
      {/* List pane */}
      <rect x="50" y="36" width="40" height="68" fill={canvas} />
      <rect x="54" y="42" width="32" height="6" fill={paper} />
      <rect x="54" y="52" width="32" height="8" rx="2" fill={accent} opacity="0.2" />
      <rect x="54" y="64" width="32" height="6" fill={paper} />
      <rect x="54" y="74" width="32" height="6" fill={paper} />
      {/* Detail pane */}
      <rect x="96" y="36" width="68" height="68" fill={faint} opacity="0.35" />
      <rect x="102" y="42" width="40" height="6" fill={paper} />
      <rect x="102" y="54" width="56" height="28" rx="3" fill={paper} />
      <Cap x="100" y="128" anchor="middle">
        list + detail
      </Cap>
    </Frame>
  ),
}

export function FoundationCover({ slug, name }: { slug: string; name: string }) {
  const render = covers[slug]
  if (!render) {
    return (
      <Frame title={name}>
        <rect x="40" y="40" width="120" height="60" stroke={soft} strokeWidth="1" />
        <Cap x="70" y="74">
          foundation
        </Cap>
      </Frame>
    )
  }
  return <>{render({ title: name })}</>
}
