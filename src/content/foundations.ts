export type FoundationTable = {
  title: string
  columns: string[]
  rows: string[][]
}

export type FoundationDoc = {
  slug: string
  name: string
  figmaNodeId: string
  summary: string
  rules: { title: string; body: string }[]
  tokens?: { name: string; value: string; note?: string }[]
  tables?: FoundationTable[]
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
      'Phone frame is 393 × 852. Top to bottom: status bar → Mobile Header sm → body → floating action / FAB → Island bottom nav → home indicator. Wider windows follow Tablet and large screens.',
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
  {
    slug: 'tablet',
    name: 'Tablet and large screens',
    figmaNodeId: '2515:7986',
    summary:
      'How a Skyline screen adapts when the window gets wider: margins, panes, navigation, sheets and grids. Tokens, colour, type, radius and components do not change. Six patterns, each shown at actual tablet size. Status · Proposed · Last reviewed 14 Dec 2026.',
    rules: [
      {
        title: 'Size classes and margins',
        body: 'Three width classes decide the layout: compact under 600 (space/lg · 16, one pane, island at the bottom), medium 600–839 (space/xl · 24, one pane, island centred), expanded 840+ (space/xl · 24, two panes, vertical island on the leading edge — open decision). The class comes from window width, not the device; under 480 tall always uses compact. Only margins, panes and navigation change — row heights, type, radius and the 16 padding inside cards stay the same. Forms and long text stop at 640 and sit centred.',
      },
      {
        title: 'List and detail side by side',
        body: 'From 840, list stays left (360 fixed) and the open record sits beside it with 24 between panes — no divider, no card around a pane. Choosing another row swaps the detail. Below 840, one pane at a time as on a phone. Rotation must not lose the open record. Rows keep the phone layout; do not add columns because the window is wider. Selected row uses accent/subtle with radius/md.',
      },
      {
        title: 'Navigation on tablet',
        body: 'Open decision. Recommendation: option B — vertical island on the leading edge from 840; island at the bottom (centred, 480 wide) below that. Slot budget unchanged: 3–5 destinations, up to two actions, one selected. Navigation belongs to the window, never a pane; top-level screens only. Whichever option is chosen applies to every module.',
      },
      {
        title: 'Sheets on a large screen',
        body: 'From 600, a bottom sheet becomes a centred sheet 640 wide at most (radius/sheet on all corners, no grabber, no drag between heights). Lists and short forms use the centred sheet; 2–7 actions on one item use a Context Menu; one urgent question uses Dialog at 311. Below 600 nothing changes. Still no sheet on a sheet.',
      },
      {
        title: 'Grids that grow',
        body: 'Cards keep their size; the grid adds columns. Nothing scrolls sideways. Stat cards: 2 / 3 / 4 columns across compact / medium / expanded. Record cards (e.g. kitchen tickets): 1 / 2 / 3–4. Gap stays space/sm · 8. Add a column when a card would pass ~400 wide; drop one under ~240. A grid is one pane — opening a card uses list-detail or the centred sheet, never a second grid.',
      },
      {
        title: 'Header and footer in split view',
        body: 'Each pane owns its own header and footer; navigation belongs to the window. Both headers are Mobile Header sm with plated actions. No Back on a top-level list; detail gains Back only below 840. One accent primary action per window, not per pane. Selection, search and filters stay in the pane they started in.',
      },
    ],
    tokens: [
      { name: 'breakpoint/compact', value: '< 600', note: 'Phone; island bottom; 16 margins' },
      { name: 'breakpoint/medium', value: '600–839', note: 'Tablet portrait; 24 margins' },
      { name: 'breakpoint/expanded', value: '≥ 840', note: 'Two panes; vertical island (proposed)' },
      { name: 'breakpoint/compact-height', value: '< 480', note: 'Always compact layout' },
      { name: 'layout/list-pane', value: '360', note: 'Fixed list width in split view' },
      { name: 'layout/reading-width', value: '640', note: 'Forms & long text max; centred sheet' },
      { name: 'layout/pane-gap', value: '24', note: 'Between panes / nav and content' },
      { name: 'layout/vertical-island', value: '78', note: 'Leading-edge island width (proposed)' },
    ],
    tables: [
      {
        title: 'Size classes',
        columns: ['Class', 'Window width', 'Side margin', 'Panes', 'Navigation'],
        rows: [
          ['Compact', 'Under 600', 'space/lg · 16', '1', 'Island at the bottom'],
          ['Medium', '600 to 839', 'space/xl · 24', '1', 'Island at the bottom, centred'],
          ['Expanded', '840 and up', 'space/xl · 24', '2', 'Vertical island (proposed)'],
        ],
      },
      {
        title: 'What the platforms do',
        columns: ['Topic', 'iPadOS', 'Android', 'Skyline proposal'],
        rows: [
          [
            'Size classes',
            'Compact and regular widths',
            'Compact <600, medium 600–839, expanded ≥840',
            'Use the Android values on both platforms',
          ],
          [
            'List and detail',
            'Split view; columns collapse when narrow',
            'Expanded shows both; medium/compact one at a time',
            'Two panes from 840; one below that',
          ],
          [
            'Navigation',
            'Tab bar near the top; can convert to sidebar',
            'Bar when compact; rail on the leading edge otherwise',
            'Island bottom to 839; vertical island from 840 (open)',
          ],
          [
            'Sheets',
            'Prefer page or form sheets; avoid popovers in compact',
            '—',
            'Centred sheet, 640 wide at most, from 600',
          ],
        ],
      },
      {
        title: 'Open decisions',
        columns: ['Decision', 'Proposed here', 'Still needed'],
        rows: [
          [
            'Tablet navigation',
            'Option B (vertical island) from 840; island bottom below that',
            'Agreement from Skyline owners — changes every module',
          ],
          [
            'Vertical island',
            'Bottom Navigation Bar, Style=Vertical island (78 wide)',
            'Publish the library once option B is agreed',
          ],
          [
            'Breakpoints',
            '600 and 840 width, 480 height (Android size classes)',
            'Tokens in Figma and code; check iPad split-screen',
          ],
          [
            'Sheet on wide windows',
            'BottomSheetv2 Detent=Centred: 640, radius/sheet all corners',
            'Confirm against keeping it on the bottom edge',
          ],
          [
            'Reading width',
            'Forms and long text stop at 640',
            'Confirm the value and add a token',
          ],
          [
            'Selected row',
            'List Item State=Selected (accent/subtle, radius/md)',
            'Publish the library',
          ],
        ],
      },
    ],
  },
]

export function getFoundation(slug: string) {
  return foundations.find((f) => f.slug === slug)
}
