export type ColourToken = {
  /** CSS custom property without leading dashes, e.g. surface-canvas */
  css: string
  /** Display name using slash path, e.g. surface/canvas */
  name: string
  note?: string
}

export type ColourTokenGroup = {
  id: string
  title: string
  description: string
  tokens: ColourToken[]
}

function role(role: string, note?: string): ColourToken[] {
  return [
    { css: `${role}-fill`, name: `${role}/fill`, note: note ?? 'Solid fill' },
    { css: `${role}-on-fill`, name: `${role}/on-fill`, note: 'Text/icon on fill' },
    { css: `${role}-subtle`, name: `${role}/subtle`, note: 'Soft tint plane' },
    { css: `${role}-border`, name: `${role}/border` },
    { css: `${role}-border-control`, name: `${role}/border-control` },
    { css: `${role}-text`, name: `${role}/text`, note: 'Text on surface' },
  ]
}

function roleStates(role: string): ColourToken[] {
  return [
    { css: `${role}-state-fill-hover`, name: `${role}/state/fill-hover` },
    { css: `${role}-state-fill-pressed`, name: `${role}/state/fill-pressed` },
    { css: `${role}-state-tint-hover`, name: `${role}/state/tint-hover` },
    { css: `${role}-state-tint-pressed`, name: `${role}/state/tint-pressed` },
    { css: `${role}-state-border-hover`, name: `${role}/state/border-hover` },
    { css: `${role}-state-border-pressed`, name: `${role}/state/border-pressed` },
    { css: `${role}-state-text-hover`, name: `${role}/state/text-hover` },
    { css: `${role}-state-text-pressed`, name: `${role}/state/text-pressed` },
    { css: `${role}-state-fill-disabled`, name: `${role}/state/fill-disabled` },
    { css: `${role}-state-on-fill-disabled`, name: `${role}/state/on-fill-disabled` },
    { css: `${role}-state-subtle-disabled`, name: `${role}/state/subtle-disabled` },
    { css: `${role}-state-text-disabled`, name: `${role}/state/text-disabled` },
    { css: `${role}-state-border-disabled`, name: `${role}/state/border-disabled` },
  ]
}

const decorativeHues = [
  'gray',
  'gray-blue',
  'gray-cool',
  'gray-modern',
  'gray-neutral',
  'gray-iron',
  'gray-true',
  'gray-warm',
  'moss',
  'green-light',
  'green',
  'lc-green',
  'teal',
  'cyan',
  'blue-light',
  'blue',
  'blue-dark',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'orange-dark',
  'orange',
  'yellow',
] as const

export const colourTokenGroups: ColourTokenGroup[] = [
  {
    id: 'surface',
    title: 'Surface',
    description: 'Planes for page, cards, overlays, and fields.',
    tokens: [
      { css: 'surface-canvas', name: 'surface/canvas', note: 'Page background' },
      { css: 'surface-default', name: 'surface/default', note: 'Cards & sections' },
      { css: 'surface-raised', name: 'surface/raised' },
      { css: 'surface-sunken', name: 'surface/sunken' },
      { css: 'surface-overlay', name: 'surface/overlay' },
      { css: 'surface-state-hover', name: 'surface/state/hover' },
      { css: 'surface-state-pressed', name: 'surface/state/pressed' },
      { css: 'surface-disabled-plane', name: 'surface/disabled-plane' },
      { css: 'surface-field-disabled', name: 'surface/field-disabled' },
      { css: 'field-fill', name: 'field/fill' },
      { css: 'field-edge', name: 'field/edge' },
      { css: 'field-fill-disabled', name: 'field/fill-disabled' },
    ],
  },
  {
    id: 'content',
    title: 'Content',
    description: 'Text and icon tones on surfaces.',
    tokens: [
      { css: 'content-default', name: 'content/default' },
      { css: 'content-muted', name: 'content/muted' },
      { css: 'content-subtle', name: 'content/subtle' },
      { css: 'content-disabled', name: 'content/disabled' },
    ],
  },
  {
    id: 'outline',
    title: 'Outline & focus',
    description: 'Borders, control edges, and focus rings.',
    tokens: [
      { css: 'outline-default', name: 'outline/default' },
      { css: 'outline-strong', name: 'outline/strong' },
      { css: 'outline-control', name: 'outline/control' },
      { css: 'outline-indicator', name: 'outline/indicator' },
      { css: 'focus-ring', name: 'focus/ring' },
    ],
  },
  {
    id: 'fill',
    title: 'Fill',
    description: 'Neutral translucent washes for plates and wells.',
    tokens: [
      { css: 'fill-default', name: 'fill/default' },
      { css: 'fill-muted', name: 'fill/muted' },
      { css: 'fill-subtle', name: 'fill/subtle' },
      { css: 'control-track-off', name: 'control/track-off' },
      { css: 'control-well', name: 'control/well' },
    ],
  },
  {
    id: 'accent',
    title: 'Accent',
    description: 'Primary brand role — one accent action per screen.',
    tokens: role('accent', 'Primary action'),
  },
  {
    id: 'neutral',
    title: 'Neutral',
    description: 'Secondary actions and chrome without brand colour.',
    tokens: role('neutral'),
  },
  {
    id: 'success',
    title: 'Success',
    description: 'Positive status — always pair with icon and label.',
    tokens: role('success'),
  },
  {
    id: 'warning',
    title: 'Warning',
    description: 'Caution. Warning on-fill is dark — never white.',
    tokens: role('warning'),
  },
  {
    id: 'danger',
    title: 'Danger',
    description: 'Errors and destructive actions.',
    tokens: role('danger'),
  },
  {
    id: 'info',
    title: 'Info',
    description: 'Informational status and tips.',
    tokens: role('info'),
  },
  {
    id: 'inverse',
    title: 'Inverse',
    description: 'Content on dark inverse surfaces (toasts, media chrome).',
    tokens: [
      { css: 'inverse-surface', name: 'inverse/surface' },
      { css: 'inverse-content', name: 'inverse/content' },
      { css: 'inverse-content-muted', name: 'inverse/content-muted' },
      { css: 'inverse-accent-text', name: 'inverse/accent-text' },
      { css: 'inverse-neutral-text', name: 'inverse/neutral-text' },
      { css: 'inverse-success-text', name: 'inverse/success-text' },
      { css: 'inverse-warning-text', name: 'inverse/warning-text' },
      { css: 'inverse-danger-text', name: 'inverse/danger-text' },
      { css: 'inverse-info-text', name: 'inverse/info-text' },
    ],
  },
  {
    id: 'accent-states',
    title: 'Accent states',
    description: 'Hover, pressed, and disabled for the accent role.',
    tokens: roleStates('accent'),
  },
  {
    id: 'decorative',
    title: 'Decorative',
    description: 'Category colours only — never for actions or status.',
    tokens: decorativeHues.flatMap((hue) => [
      { css: `decorative-${hue}-fill`, name: `decorative/${hue}/fill` },
      { css: `decorative-${hue}-subtle`, name: `decorative/${hue}/subtle` },
      { css: `decorative-${hue}-text`, name: `decorative/${hue}/text` },
    ]),
  },
]
