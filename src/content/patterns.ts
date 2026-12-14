export type PatternDoc = {
  slug: string
  name: string
  kind: 'decision' | 'pattern'
  figmaNodeId: string
  summary: string
  rows?: { need: string; use: string }[]
  rules: string[]
}

export const patterns: PatternDoc[] = [
  {
    slug: 'feedback',
    name: 'Feedback: Alert, Snackbar, Toast or Tooltip',
    kind: 'decision',
    figmaNodeId: '2028:1955',
    summary: 'Pick the feedback surface by how long it stays and who triggered it.',
    rows: [
      { need: 'Problem/status that stays until fixed, tied to a screen or card', use: 'Alert' },
      { need: 'Confirm something the person just did, with Undo', use: 'Snackbar' },
      { need: 'System event the person didn’t trigger', use: 'Toast' },
      { need: 'Explain an icon/control', use: 'Tooltip' },
    ],
    rules: [
      'One snackbar at a time (a new one replaces the old).',
      'Colour + icon + words.',
      'Never a Toast for an error the person must act on.',
    ],
  },
  {
    slug: 'choosing',
    name: 'Choosing one option',
    kind: 'decision',
    figmaNodeId: '2029:1841',
    summary: 'Match the control to how many options and whether they’re views, filters, or form answers.',
    rows: [
      { need: '2–4 views of the same content', use: 'Content Switcher (always md)' },
      { need: '2–5 sibling sections of one screen', use: 'Tabs (under the header)' },
      { need: 'Filter a list, several filters at once', use: 'Tags/chips (selected = Solid)' },
      { need: 'Form question, 2–5 short choices', use: 'Radio Group' },
      { need: '6+ options or long labels', use: 'Select → Picker in a bottom sheet' },
    ],
    rules: [
      'Never hide a frequent filter in a dropdown.',
      'Never a long column of radios.',
    ],
  },
  {
    slug: 'overlays',
    name: 'Overlays: sheet, dialog, menu or tooltip',
    kind: 'decision',
    figmaNodeId: '2029:2282',
    summary: 'Count the answers. One question + 1–2 answers → Dialog; more answers, any input or a list → sheet.',
    rows: [
      { need: 'Choose from a list, short form, several answers', use: 'Bottom sheet (BottomSheetv2)' },
      { need: 'One urgent question with one or two answers', use: 'Dialog (311 wide, radius 16)' },
      { need: '2–7 actions on one item', use: 'Context Menu' },
      { need: 'Explain a control', use: 'Tooltip' },
      { need: 'Task with several steps', use: 'A new screen' },
    ],
    rules: [
      'Main sheet action at the bottom (footer), not top-right.',
      'Never stack a sheet on a sheet.',
      'Dialog: verbs as labels; scrim tap and system back = Cancel.',
      'Undoable → neither overlay — act then Snackbar with Undo.',
    ],
  },
  {
    slug: 'lists',
    name: 'Lists: List Item, List Section or Card',
    kind: 'decision',
    figmaNodeId: '2029:2779',
    summary: 'Pick the container by how many rows and how mixed the content is.',
    rows: [
      { need: 'Long scrolling set of one kind', use: 'List Items' },
      { need: 'Short group of related rows (settings, record fields)', use: 'List Section (Grouped)' },
      { need: 'Summary mixing text, numbers, actions, media', use: 'Card' },
    ],
    rules: [
      'One row size per list.',
      'No card in a card, no section in a card.',
      'Cards are not for plain lists of records.',
    ],
  },
  {
    slug: 'navigation',
    name: 'Navigation',
    kind: 'pattern',
    figmaNodeId: '2033:2751',
    summary: 'Island bottom nav for top-level areas; every screen uses Mobile Header sm with Back, title and subtitle.',
    rules: [
      'Bottom nav: Island style, 3–5 top-level areas; Flat is not used in new work.',
      'Every screen uses Mobile Header size sm. Large titles are not used.',
      'Drill-in subtitle names the parent (“Lead · Acme Inc.”). Back keeps scroll position and filters.',
      'Tabs sit directly under the header. Never Tabs + Content Switcher for the same job.',
      'Header actions: icons of one size, most used first, Search last.',
      'Breadcrumb only for deep folder trees.',
    ],
  },
  {
    slug: 'forms',
    name: 'Forms',
    kind: 'pattern',
    figmaNodeId: '2033:2411',
    summary: 'One column, labels above, placeholder = example never the label. Keep Save enabled.',
    rules: [
      'Required mark on the label. Validate on blur and all fields on submit.',
      'Error = red edge + message that says how to fix it.',
      'Primary action full width at the bottom; never two primaries side by side.',
      'Group 7+ fields under section titles.',
      'Back with unsaved changes → Dialog (Discard / Keep editing) or sheet when Save is also an option.',
    ],
  },
  {
    slug: 'empty-loading-error',
    name: 'Empty, loading and error states',
    kind: 'pattern',
    figmaNodeId: '2036:2724',
    summary: 'Skeletons not spinners; empty says what will appear + one action.',
    rules: [
      'Loading → skeletons shaped like the content; Progress Bar when progress is known.',
      'Empty first use → what will appear + one action (Illustration).',
      'No results → “nothing matched” + Clear filters (Icon).',
      'Error, nothing loaded → what failed + Try again. Refresh failed → keep content, Alert at the top.',
      'Empty-state buttons are size md, primary first.',
    ],
  },
  {
    slug: 'search-filter',
    name: 'Search and filter',
    kind: 'pattern',
    figmaNodeId: '2036:3094',
    summary: 'Search is the last action in the module toolbar; it opens a search screen with the field at the top.',
    rules: [
      '3–4 most used filters as chips; the rest in a Large filter sheet with Confirm.',
      'Selected chip = Solid. Show result count and Clear all.',
      'No match → Empty State with Clear filters.',
      'Keep search and filters when returning from a record.',
    ],
  },
  {
    slug: 'bulk-selection',
    name: 'Bulk selection',
    kind: 'pattern',
    figmaNodeId: '2036:3586',
    summary: 'Long press a row (or Select in the toolbar) to enter selection mode.',
    rules: [
      'Header shows “3 selected” and Back exits.',
      'Checkbox on every row. Actions in a bar at the bottom, only those valid for every item.',
      'Delete uses Danger. Undoable → Snackbar with Undo. Destructive → confirm.',
      'Offer Select all for long lists.',
    ],
  },
  {
    slug: 'destructive',
    name: 'Destructive confirmation',
    kind: 'pattern',
    figmaNodeId: '2037:3233',
    summary: 'Undoable → act then Snackbar. Irreversible → Dialog first.',
    rules: [
      'Name the item and the cost: “Delete Ada Byron?” + what else goes + “can’t be undone”.',
      'Destructive button repeats the verb, Danger intent; Cancel neutral.',
      'Account/workspace deletion → confirm and type the name.',
      'Swipe-to-delete still confirms when irreversible.',
    ],
  },
  {
    slug: 'list-detail',
    name: 'List and detail screens',
    kind: 'pattern',
    figmaNodeId: '2037:3696',
    summary: 'Rows show the minimum; the whole row opens the record.',
    rules: [
      'Name, one line of context, avatar/icon; two lines max.',
      'Secondary actions in a swipe or the record, not on the row.',
      'Record screen: who/what it is, then sections; Tabs when several kinds of content.',
      'One or two main actions in a bottom bar, one primary.',
      'Back returns to the same scroll position with filters.',
    ],
  },
  {
    slug: 'settings',
    name: 'Settings screens',
    kind: 'pattern',
    figmaNodeId: '2037:4160',
    summary: 'Related settings in List Sections. Switches apply immediately — no Save button.',
    rules: [
      'Rows with options show the current value and open a Picker or screen.',
      'Rows that open a screen show a chevron.',
      'Sign out / Delete account last, apart, Danger intent.',
      'People’s words (“Push notifications”).',
    ],
  },
  {
    slug: 'share-sheet',
    name: 'Share sheet',
    kind: 'pattern',
    figmaNodeId: '2226:6818',
    summary: 'One question: is it going to a contact through our channels?',
    rows: [
      { need: 'Link to a contact (payment, invoice, booking, form)', use: 'HighLevel share sheet' },
      { need: 'Same link for anything else', use: 'Native sheet' },
      { need: 'File / export / image / QR / vCard / text / event', use: 'Native share sheet' },
    ],
    rules: [
      'HighLevel sheet: Copy inside the sheet, SMS/Email/WhatsApp first, More → native.',
      'Prefill an editable message; footer button names the channel (“Send by SMS”).',
      'After sending → close + Snackbar; on failure keep the sheet open with the error.',
    ],
  },
]

export function getPattern(slug: string) {
  return patterns.find((p) => p.slug === slug)
}
