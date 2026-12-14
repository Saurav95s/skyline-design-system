export type FoundationDoc = {
  slug: string
  name: string
  figmaNodeId: string
  summary: string
  rules: { title: string; body: string }[]
  tokens?: { name: string; value: string; note?: string }[]
}

export const foundations: FoundationDoc[] = [
  {
    slug: 'colour',
    name: 'Colour',
    figmaNodeId: '153:429',
    summary:
      'Pick in order: plane → content → lines → role. Most screens need little colour. Name the job, not the hex — semantic tokens only.',
    rules: [
      {
        title: 'One accent action per screen',
        body: 'Accent marks the next step or the current selection; everything else neutral. Icons are neutral/text, headings content/default — never accent for decoration.',
      },
      {
        title: 'Never colour alone',
        body: 'Status = colour + icon/mark + word. Fills bring their own text: text on a fill uses that role’s on-fill. Warning text is dark (warning/on-fill), never white.',
      },
      {
        title: 'Four modes',
        body: 'HighRise Light / Dark and LeadConnector Light / Dark. Check every new screen in all four.',
      },
      {
        title: 'Tokens, not opacity',
        body: 'Opacity changes contrast on every plane. Use semantic tokens. Decorative hues only tell categories apart.',
      },
    ],
    tokens: [
      { name: 'surface/canvas', value: '#EFF2F6', note: 'Page background' },
      { name: 'surface/default', value: '#FFFFFF', note: 'Cards & sections' },
      { name: 'content/default', value: '#0E0F11' },
      { name: 'content/muted', value: '#4B4D52' },
      { name: 'accent/fill', value: '#1762F7' },
      { name: 'success/fill', value: '#008349' },
      { name: 'warning/fill', value: '#C26F00' },
      { name: 'danger/fill', value: '#E00E10' },
      { name: 'info/fill', value: '#0075AA' },
    ],
  },
  {
    slug: 'typography',
    name: 'Typography',
    figmaNodeId: '2012:999',
    summary:
      'Components already carry their type — never restyle text inside a component. Weight and colour carry importance; most UI text is bodyMd 14/20.',
    rules: [
      {
        title: 'Weight = importance',
        body: 'Semibold for what people scan for (name, price). Regular for what they read. Medium only for small labels.',
      },
      {
        title: 'Colour = importance',
        body: 'content/default for names and values, content/muted for supporting text, content/subtle only for least-important metadata — never sentences.',
      },
      {
        title: 'Writing',
        body: 'Sentence case (title case only for module names). Names one line; previews two lines max then “…”. Counts in brackets: “Unread (980)”. Tabular figures for numbers that line up.',
      },
    ],
    tokens: [
      { name: 'titleLg', value: '30/38', note: 'Hero / KPI numbers' },
      { name: 'titleMd', value: '24/32' },
      { name: 'titleSm', value: '20/30', note: 'Section titles' },
      { name: 'bodyLg', value: '16/24', note: 'Long reading' },
      { name: 'bodyMd', value: '14/20', note: 'Rows, cards' },
      { name: 'bodySm', value: '13/18' },
      { name: 'labelMd', value: '12/17' },
      { name: 'labelSm', value: '11/16', note: 'Smallest on screen' },
    ],
  },
  {
    slug: 'spacing',
    name: 'Spacing & layout',
    figmaNodeId: '2011:999',
    summary: 'One scale, seven steps. Nothing in between. Closer means related; inside a group is never looser than around it.',
    rules: [
      {
        title: 'The scale',
        body: '4 · 8 · 12 · 16 · 24 · 32 · 36. space/xs 4 — icon to label · space/sm 8 — between cards · space/md 12 — rows inside a card · space/lg 16 — screen margin & card padding · space/xl 24 — between groups · space/xxl 32 · space/section 36.',
      },
      {
        title: 'Space before lines',
        body: 'Separate with a gap first; dividers belong inside lists; never a box around a box.',
      },
      {
        title: 'Tap area sets the minimum',
        body: 'A control keeps 44 even with a 20 glyph.',
      },
    ],
    tokens: [
      { name: 'space/xs', value: '4' },
      { name: 'space/sm', value: '8' },
      { name: 'space/md', value: '12' },
      { name: 'space/lg', value: '16' },
      { name: 'space/xl', value: '24' },
      { name: 'space/xxl', value: '32' },
      { name: 'space/section', value: '36' },
    ],
  },
  {
    slug: 'radius',
    name: 'Corner radius',
    figmaNodeId: '534:1786',
    summary:
      'One radius per element. Nesting: inner = outer − padding. Max three rounded levels. Corner smoothing 60% on rounded rectangles (Figma only).',
    rules: [
      { title: 'Edge chrome', body: 'Header, docked nav, dividers, full-bleed media, rows inside a section → radius/none (0).' },
      { title: 'Small controls', body: 'Checkbox, tag default, compact fields, skeleton lines → radius/sm (4).' },
      { title: 'Fields & inset blocks', body: 'Inputs, selects, OTP, choice cards, icon plates → radius/md (8).' },
      { title: 'Floating layers', body: 'Menus, snackbars, toasts, tooltips → radius/lg (16) — guide target; library may still use 8.' },
      { title: 'Surfaces', body: 'Cards, list sections, alerts → radius/surface (24). Dialogs → 16.' },
      { title: 'Sheets & pills', body: 'Bottom sheets top corners → radius/sheet (40). Buttons, avatars, badges, FAB → radius/full.' },
    ],
    tokens: [
      { name: 'radius/none', value: '0' },
      { name: 'radius/2xs', value: '2' },
      { name: 'radius/sm', value: '4' },
      { name: 'radius/md', value: '8' },
      { name: 'radius/lg', value: '16' },
      { name: 'radius/surface', value: '24' },
      { name: 'radius/sheet', value: '40' },
      { name: 'radius/full', value: '9999' },
    ],
  },
  {
    slug: 'elevation',
    name: 'Shadows & elevation',
    figmaNodeId: '112:155',
    summary:
      'Tone first, shadow second: cards and sections are flat (white on grey canvas). A shadow means it lifts — only things you press, move, or that float.',
    rules: [
      {
        title: 'Four depths',
        body: 'flat (cards, sections, alerts) · raised (solid buttons, switch thumbs, fields in light) · floating (menus, tooltips, snackbars) · overlay (sheets, dialogs — always with a scrim). Island has its own style.',
      },
      {
        title: 'One light above',
        body: 'Y-offset only, never x, never coloured. Dark mode: lighter planes lift, shadow opacity ×3. Field shadow = none in dark.',
      },
      {
        title: 'One lifted thing per stack',
        body: 'The button in a card, not the card. Dim the page for modals with a scrim.',
      },
    ],
  },
  {
    slug: 'icons',
    name: 'Icons',
    figmaNodeId: '121:175',
    summary:
      'One set: Untitled UI line, 2px stroke, round caps, currentColor. No fills (except meaningful filled shapes), no emoji, never Material Symbols.',
    rules: [
      {
        title: 'Sizes that matter',
        body: '24 for anything standalone (header, tabs, list leads, FAB) · 20 inside controls · 16–18 inside small controls · 12/14 in tags. Never 22/26.',
      },
      {
        title: 'Selection',
        body: 'Colour + plate, never swapping to a filled glyph. Ghost header actions: no plate at rest. Every tappable icon has a 44 target.',
      },
    ],
  },
  {
    slug: 'accessibility',
    name: 'Touch targets & accessibility',
    figmaNodeId: '2014:1018',
    summary: '44 × 44 iOS / 48 × 48 Android whatever the visible size; ≥ 8 between targets.',
    rules: [
      {
        title: 'Contrast',
        body: 'Text 4.5:1 (3:1 for 24px+ or ~19px bold); meaningful icons and control edges 3:1.',
      },
      {
        title: 'Labels & focus',
        body: 'Every icon-only button has a spoken label. Focus always visible; a validation border never replaces it.',
      },
    ],
  },
  {
    slug: 'states',
    name: 'States',
    figmaNodeId: '2014:2215',
    summary:
      'States come from {role}/state tokens — never mixed by hand, never opacity. Every component has default, pressed, disabled; others only where they apply.',
    rules: [
      {
        title: 'Pressed & selected',
        body: 'Pressed = one step deeper in the same role. Selected = next emphasis up (outline → soft → solid).',
      },
      {
        title: 'Disabled, error, loading',
        body: 'Disabled = its own tokens, same size and place, no shadow. Error = danger edge + how-to-fix message. Loading = skeleton in the shape of what loads.',
      },
    ],
  },
  {
    slug: 'motion',
    name: 'Motion',
    figmaNodeId: '2012:1486',
    summary: 'Motion explains cause; only the changed thing moves; never block the next tap; Reduce Motion → cross-fade.',
    rules: [
      {
        title: 'Durations',
        body: 'quick 120ms (presses, checkbox/radio/switch) · normal 220ms (accordions, switcher/tabs, snackbar appear) · slow 380ms (sheets, dialogs, screen changes) · loop 1140ms (spinner, shimmer).',
      },
    ],
    tokens: [
      { name: 'motion/quick', value: '120ms' },
      { name: 'motion/normal', value: '220ms' },
      { name: 'motion/slow', value: '380ms' },
      { name: 'motion/loop', value: '1140ms' },
    ],
  },
  {
    slug: 'gradients',
    name: 'Gradients',
    figmaNodeId: '495:1796',
    summary:
      'Role gradients follow mode and white-label seed. Decorative gradients follow mode only — categories/illustration, never actions or status. One gradient emphasis surface per screen.',
    rules: [
      {
        title: 'Role vs decorative',
        body: 'Role: solid fill → pressed fill; subtle → surface. Decorative: indigo→purple, violet→pink, blue→cyan, blue→violet, teal→green, orange→rose. Text on a solid gradient uses on-fill.',
      },
    ],
  },
  {
    slug: 'screen-anatomy',
    name: 'Screen anatomy',
    figmaNodeId: '2334:1524',
    summary:
      'Only the 393 × 852 iPhone frame is defined today. Top to bottom: status bar → Mobile Header sm → body → floating action / FAB → Island bottom nav → home indicator.',
    rules: [
      {
        title: 'Floating stack',
        body: 'Top to bottom: snackbar → FAB or floating action bar → island. Nothing overlaps. Status bar takes the screen colour, never its own fill.',
      },
      {
        title: 'Body',
        body: '16 side margin, 16 inside cards, 24 between groups; leave room at the end for the island.',
      },
    ],
  },
]

export function getFoundation(slug: string) {
  return foundations.find((f) => f.slug === slug)
}
