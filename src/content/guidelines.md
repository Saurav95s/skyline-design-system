# Skyline guidelines — what every prototype follows

Condensed from the Skyline guide frames in Figma (all **Proposed**, last reviewed 26 Nov – 14 Dec 2026):
- **Foundations branch** `K1XtySvlmf2QlK7jaBM3Ex` — page "Principles & how we work" (Design principles) and page "Foundation guides" (Corner radius, Spacing & layout, Typography, Colour, Shadows & elevation, Icons, Touch targets & accessibility, States, Motion, Gradients, Screen anatomy).
- **Decisions & Patterns branch** `j37hlkY9qP8lDq4hoNTR1y` — page "Decisions & Patterns" (4 decision guides, 9 patterns incl. Share sheet) and **Tablet and large screens** (`2515:7986`).

When a guide and the library disagree, build what the **library component** does today, and mention the guide's target to the user if it's visible on screen (see "Library vs guide"). When a case isn't covered, decide with the six principles.

---

## 1 · Design principles
1. **Meaning before appearance** — pick the job first, then the token. Accent = the next step; status colours = status; decorative hues mean nothing.
2. **Same job, same component** — people recognise patterns before they read. A new pattern needs a reason no existing one can do the job.
3. **Hierarchy without noise** — group with space, type weight and content colour before adding lines, boxes or shadows.
4. **Predictable geometry** — spacing 4–36, one radius per element, 44 targets.
5. **Accessible in every state and theme** — 4.5:1 text, 44 iOS / 48 Android targets, never colour alone, visible focus, all four colour modes.
6. **One source of truth** — a rule is approved only when guide, Figma component and code agree.

## 2 · Screen anatomy
Top to bottom: **status bar** (takes the screen colour, never its own fill) → **Mobile Header sm** (Back, title, subtitle; actions are icons of one size; Search last) → **body** (16 side margin, 16 inside cards, 24 between groups; leave room at the end for the island) → **floating action bar / FAB** (floating elevation, full radius) → **Island bottom nav** (3–5 fixed items, floats, island elevation) → **home indicator** (nothing tappable in the bottom safe area or under the Dynamic Island).
Floating stack order, top to bottom: snackbar → FAB or floating action bar → island. Nothing overlaps.
Phone frame is **393 × 852**. Wider windows follow **Tablet and large screens**.

## 2b · Tablet and large screens
How a Skyline screen adapts when the window gets wider. Tokens, colour, type, radius and components do **not** change — only margins, panes, navigation, sheets and grids. Status · Proposed · 14 Dec 2026. First used by HighLevel Restaurants.
- **Size classes** (Android values on both platforms): **compact** under 600 (space/lg · 16, one pane, island bottom) · **medium** 600–839 (space/xl · 24, one pane, island centred) · **expanded** 840+ (space/xl · 24, two panes, vertical island on the leading edge — open decision). Class comes from window width, not device; height under 480 always compact. Forms and long text stop at **640** and sit centred.
- **List and detail**: from 840, list pane **360** fixed + detail fills the rest, **24** between panes, no divider. Below 840, one pane as on phone. Selected row = accent/subtle, radius/md. Rotation must keep the open record.
- **Navigation** (open): recommend vertical island from 840; island at bottom (480 wide, centred) below that. 3–5 destinations; belongs to the window, never a pane.
- **Sheets**: from 600, centred sheet ≤640 with radius/sheet on all corners (no grabber). Context Menu for 2–7 item actions; Dialog stays 311. No sheet on a sheet.
- **Grids**: cards keep size, columns wrap (stat 2/3/4 · tickets 1/2/3–4); gap space/sm · 8; never sideways scroll. Opening a card uses list-detail or centred sheet.
- **Split headers/footers**: each pane owns Mobile Header sm + footer; one accent primary per window; nav outside both panes.

## 3 · Spacing & layout
- One scale, seven steps: **4 · 8 · 12 · 16 · 24 · 32 · 36**. Nothing in between.
- space/xs 4 — icon to label, inside tags, tight stacks · space/sm 8 — between cards in a stack, tight groups · space/md 12 — rows of text/controls inside a card · space/lg 16 — screen margin, padding in cards, sections and sheets · space/xl 24 — between groups · space/xxl 32 — above a new block, around an empty state · space/section 36 — between list sections (code).
- Closer means related; inside a group is never looser than around it.
- Space before lines: separate with a gap first; dividers belong inside lists; never a box around a box.
- Tap area sets the minimum: a control keeps 44 even with a 20 glyph.
- padding/x, padding/y, padding/control tokens are for components only.

## 4 · Corner radius (rules 19 Nov — "rounder look")
| Element | Radius | Token |
|---|---|---|
| Edge chrome: header, docked nav, dividers, full-bleed media, rows inside a section | 0 | radius/none |
| Parts inside small controls (tag counter, grabber) | 2 | radius/2xs |
| Small rectangular controls ≤ 32 tall: checkbox, tag default, compact fields, skeleton lines; inner corners of a segmented section | 4 | radius/sm |
| Fields and inset blocks: inputs, selects, OTP, choice cards, icon plates, standalone rows, panels/alerts **inside** a card | 8 | radius/md |
| Transient floating layers: menus, snackbars, toasts, tooltips | 16 | radius/lg |
| Surfaces on the canvas: cards, list sections, stat cards, alerts, banners, dialogs (dialog 16) | 24 | radius/surface |
| Bottom sheets (top corners) | 40 | radius/sheet |
| Pills & circles: buttons, icon buttons, rounded tags, pill switcher, avatars, switches, radios, badges, progress, FAB; islands and floating bars | full | radius/full |

Nesting: inner = outer − padding (24 card, 16 padding → 8 panel). Max three rounded levels (card, panel, control). Pills are exempt. Corner smoothing 60% on rounded rectangles (Figma only).

## 5 · Typography
- Components already carry their type — never restyle text inside a component; style only text you add.
- Weight = importance: **Semibold** for what people scan for (name, price), **Regular** for what they read, **Medium** only for small labels.
- Colour = importance: content/default for names and values, content/muted for supporting text, content/subtle only for least-important metadata, never sentences.
- Most text is **bodyMd 14/20** (rows, cards, summaries); **bodyLg 16/24** for long reading (threads, notes, onboarding).
- Never change line height; add room with a spacing token on the frame.
- Scale for text you place: titleLg 30/38 hero/KPI numbers (not screen titles) · titleMd 24/32 smaller KPIs · titleSm 20/30 section titles · *16/24 Semibold (proposed)* price/name people scan for · bodyLg · bodyMd · bodySm 13/18 supporting line · *12/17 Regular (proposed)* metadata (times, durations, emails) · labelLg 13/18 labels on controls you build, group headings · labelMd 12/17 card headings, status words, counts · labelSm 11/16 captions, badges · code. displayLg/Md are web only; displaySm is being removed.
- Writing: sentence case (title case only for module names). Names one line; previews two lines max then "…". Never truncate control or nav labels — write a shorter word. Counts in brackets: "Unread (980)". Tabular figures for numbers that line up.
- Smallest text on screens 11; 10 only inside the bottom nav.

## 6 · Colour
- Pick in order: **plane → content → lines → role**. Most screens need little colour.
- Name the job, not the hex: semantic tokens only, never primitives.
- **One accent action per screen.** Accent marks the next step or the current selection; everything else neutral. Icons are neutral/text, headings content/default — never accent for decoration.
- Never colour alone: status = colour + icon/mark + word.
- Fills bring their own text: text on a fill uses that role's on-fill. **Warning text is dark** (warning/on-fill), never white.
- Allowed pairs: on a plane → content/* or {role}/text · on a solid fill → {role}/on-fill · on {role}/subtle → {role}/text, content/default/muted · on inverse/surface → inverse/* only (accent/text fails there) · decorative subtle → same hue's text only.
- Tokens, not opacity — opacity changes contrast on every plane.
- Decorative hues only tell categories apart (calendars, pipelines). fill/subtle is the lighter grey for tiles inside sheets.

## 7 · Shadows & elevation
- Tone first, shadow second: cards and sections are flat (white on grey canvas).
- A shadow means it lifts: only things you press, move, or that float.
- One light straight above: y-offset only, never x, never coloured.
- Four depths: **flat** (cards, sections, alerts, rows, tags, headers, outline/ghost buttons) · **raised** (solid buttons, switch thumbs, selected segments, fields in light) · **floating** (menus, tooltips, snackbars, toasts, Ask AI, dragged items) · **overlay** (sheets, dialogs, pickers — always with a scrim). Island has its own style.
- Dark mode: lighter planes lift, shadow opacity ×3. Field shadow = none in dark.
- State changes: pressed solid button → flat; dragged row → floating; disabled → never a shadow; focused field → flat + 3px edge.
- One lifted thing per stack (the button in a card, not the card). Dim the page for modals with a scrim.

## 8 · Icons
- One set: Untitled UI line, 2px stroke, round caps, currentColor. No fills (except a filled shape that means something, e.g. starred), no emoji, **never Material Symbols** (snake_case).
- 24 for anything standalone (header, tabs, list leads, FAB, back) · 20 inside controls (buttons md, fields, menus, section actions) · 16–18 inside small controls and beside text · 12/14 in tags. Never 22/26.
- Every tappable icon has a 44 target. Colour comes from the context; colour only when it means something.
- Selection = colour + plate, never swapping to a filled glyph. Ghost header actions: no plate at rest.
- Quick map: header back & actions 24 in 40 box · bottom nav 24 (32 plate when selected) · Ask AI/FAB 24 in 56 · list lead 24 (or in 40 plate) · field prefix 20 · button 20 (24 at lg) · app tile 24 in 48 tile · section actions 20 in 32 ghost · stat card 18 on 32 Featured Icon sm · context menu 20 lead · snackbar 20 · trailing chevron 24 · empty state 20 on 36 / 24 on 40 · tags 12/14/16/18.

## 9 · Touch targets & accessibility
- 44 × 44 iOS / 48 × 48 Android (proposed) whatever the visible size; ≥ 8 between targets.
- Text 4.5:1 (3:1 for 24px+ or ~19px bold); meaningful icons and control edges 3:1. Custom compositions (text on images, gradients, decorative colours) need a manual check.
- Every icon-only button has a spoken label (`aria-label`); informative images have a description.
- Focus always visible (focus ring); a validation border never replaces it.
- Check every new screen in all four modes.

## 10 · States
- States come from {role}/state tokens — never mixed by hand, never opacity.
- Pressed = one step deeper in the same role (raised button goes flat). Selected = next emphasis up (outline → soft → solid), e.g. accent/subtle + accent/text, solid for the one primary choice.
- Disabled = its own tokens, same size and place, no shadow. Error = danger edge + message that says how to fix it. Success = success edge + short message. Loading = skeleton in the shape of what loads. Hover only for pointer devices.
- Every component has default, pressed, disabled; others only where they apply.

## 11 · Motion
quick 120ms (presses, cross-fades, checkbox/radio/switch) · normal 220ms (accordions, reveals, switcher/tabs selection, snackbar/toast/tooltip appear) · slow 380ms (sheets, dialogs, screen changes) · loop 1140ms (spinner, shimmer). Motion explains cause; only the changed thing moves; never block the next tap; only waiting loops; Reduce Motion → cross-fade.

## 12 · Gradients
Role gradients (solid fill → pressed fill; subtle → surface) follow mode and white-label seed. Decorative gradients (indigo→purple, violet→pink, blue→cyan, blue→violet, teal→green, orange→rose) follow mode only — categories/illustration, never actions or status. **One gradient emphasis surface per screen** (e.g. Ask AI, a hero card). Text on a solid gradient uses on-fill.

---

## Decision guides

### Feedback: Alert, Snackbar, Toast or Tooltip
| Need | Use |
|---|---|
| Problem/status that stays until fixed, tied to a screen or card | **Alert** (inline, up to 2 buttons, intent colour, flat) |
| Confirm something the person just did, with Undo | **Snackbar** (bottom above nav, leaves by itself, one text action) |
| System event the person didn't trigger (sync done, connection lost) | **Toast** (status icon, no action) |
| Explain an icon/control | **Tooltip** (long press) |
One snackbar at a time (a new one replaces the old). Colour + icon + words. Never a Toast for an error the person must act on.

### Choosing one option
| Need | Use |
|---|---|
| 2–4 views of the same content | **Content Switcher**, always size md |
| 2–5 sibling sections of one screen | **Tabs** (under the header) |
| Filter a list, several filters at once | **Tags/chips** (scroll sideways; selected chip = **Solid**, others Outlined) |
| Form question, 2–5 short choices | **Radio Group** |
| 6+ options or long labels | **Select → Picker in a bottom sheet** (search from ~10 options) |
Never hide a frequent filter in a dropdown; never a long column of radios.

### Overlays: sheet, dialog, menu or tooltip
| Need | Use |
|---|---|
| Choose from a list, short form, several answers | **Bottom sheet** (BottomSheetv2; Medium or Large detent) |
| One urgent question with one or two answers (e.g. irreversible delete) | **Dialog** (centred, 311 wide, radius 16, never scrolls) |
| 2–7 actions on one item | **Context Menu** (next to the item) |
| Explain a control | Tooltip |
| Task with several steps | **A new screen** |
Count the answers: 1 question + 1–2 answers → Dialog; more answers, any input or a list → sheet; undoable → neither, act then Snackbar with Undo. Main sheet action at the **bottom** (footer), not top-right. Never stack a sheet on a sheet. Dialog: verbs as labels, the way out says Cancel; scrim tap and system back = Cancel. Use BottomSheetv2, not the older Modal Bottom Sheet.

### Lists: List Item, List Section or Card
Long scrolling set of one kind → **List Items** · short group of related rows (settings, record fields) → **List Section (Grouped)**, rows radius 0 · summary mixing text, numbers, actions, media → **Card**. One row size per list. No card in a card, no section in a card. Cards are not for plain lists of records.

---

## Patterns

### Navigation
- Bottom nav: **Island style**, 3–5 top-level areas, same on every top-level screen; More holds the rest. **Flat is not used in new work.** Leave room at the end of lists.
- **Every screen uses Mobile Header size sm** with Back, a title and a subtitle (module screens go Back to Home; title can carry the count). Inboxes use the Switcher title. Large titles (titleLg headers) are not used.
- Drill-in screens use the same header; subtitle names the parent ("Lead · Acme Inc."). Back keeps scroll position and filters.
- Tabs sit directly under the header and switch sibling sections. Never Tabs + Content Switcher for the same job.
- Header actions: icons of one size, most used first, **Search last**.
- Breadcrumb only for deep folder trees. Bottom nav on drill-in screens: open point (commonly hidden).

### Forms
One column, labels above, placeholder = example never the label. Required mark on the label. Validate on blur and all fields on submit; error = red edge + message that says how to fix it ("Enter a full email address"). Right keyboard per field. **Keep Save enabled**; on tap show every error and focus the first. Primary action full width at the bottom, above the keyboard; never two primaries side by side. Group 7+ fields under section titles. Back with unsaved changes → Dialog (Discard / Keep editing) or sheet when Save is also an option.

### Empty, loading and error states
Loading → skeletons shaped like the content (Progress Bar when progress is known); never a blank screen or a lone spinner for a list. Empty first use → say what will appear + one action (Illustration). No results → "nothing matched" + Clear filters (Icon). Error, nothing loaded → what failed in plain words + Try again. Refresh failed → keep content, Alert at the top. Empty-state buttons are size md, primary first, one action where possible. Offline → Alert with last update time.

### Search and filter
Search is the **last action in the module toolbar/header**; it opens a search screen with the field at the top (placeholder says what is searched). 3–4 most used filters as chips (row scrolls); the rest in a Large filter sheet with Confirm. Filters/Sort chips carry icons. Active filters visible (Solid chip or a count on the Filter chip). Show result count and Clear all. No match → Empty State with Clear filters. Keep search and filters when returning from a record. Search scope = this list by default.

### Bulk selection
Long press a row (or Select in the toolbar) to enter selection mode. Header shows "3 selected" and Back exits. Checkbox on every row (trailing today). Actions in a bar at the bottom, only those valid for every item; Delete uses Danger. Undoable → Snackbar with Undo ("3 conversations archived"). Destructive → confirm. Offer Select all for long lists (header action). Keep the list still during selection.

### Destructive confirmation
Undoable (archive, mark read, remove tag) → act, then Snackbar with Undo. Irreversible / many items / others' data → **Dialog** first. More than confirm/cancel (also delete related deals) → bottom sheet with options. Account/workspace deletion → confirm and type the name. Name the item and the cost: "Delete Ada Byron?" + what else goes + "can't be undone". Destructive button repeats the verb, Danger intent; Cancel neutral; scrim/back cancel. Snackbar after deleting. Swipe-to-delete still confirms when irreversible.

### List and detail screens
Rows show the minimum: name, one line of context, avatar/icon; two lines max. Whole row opens the record; secondary actions in a swipe or the record, not on the row. Record screen starts with who/what it is (hero for people and companies, header only for simple records), then sections; Tabs when it has several kinds of content. One or two main actions in a bottom bar, one primary. Back returns to the same scroll position with filters. Group headers in long lists → a section label above each group.

### Settings screens
Related settings in List Sections with a short plain title above each. Switches apply immediately — **no Save button**. Rows with options show the current value and open a Picker or screen. Rows that open a screen show a chevron. Sign out / Delete account last, apart, Danger intent. People's words ("Push notifications").

### Share sheet
One question: **is it going to a contact through our channels?**
| What's shared | Sheet |
|---|---|
| Link to a contact (payment link, invoice, booking page, form, survey) | **HighLevel share sheet** |
| Same link for anything else | Native sheet |
| File (invoice/receipt PDF, estimate, contract) | Native — HighLevel sheet only to email it to a contact |
| Export (report CSV, transactions, call recording) · image/QR · contact card (vCard) · text (promo code, address) · event (.ics) | **Native share sheet** |
HighLevel sheet (BottomSheetv2 + share content): title names the thing and person ("Share payment link", "Jordan Lee · $240.00") · link row with Copy **inside** the sheet (one Share button on the screen, never a separate Copy button) · "Send with" our channels first: SMS, Email, WhatsApp (only those set up and valid for the contact; none → open native directly) · **More** always present → opens the native sheet (iOS Activity View, Android Sharesheet — never rebuilt, restyled or reordered; pass a title and the link) · prefilled message people can edit · footer button names the channel ("Send by SMS"). Android Back closes the sheet first; keyboard pushes the sheet up. iOS swipe down or Close. Link can't be created (no payment provider) → don't open a sheet; say why and link to set-up. After sending → close + Snackbar; on failure keep the sheet open with the error.

---

## Library vs guide (build the library; know the target)
| Component | Library today (the kit) | Guide target |
|---|---|---|
| Buttons | radius 8 (4 on xs) | Full pill (add Shape = Pill) |
| Snackbar, Toast, Tooltip, Context Menu | radius 8 | 16 |
| Alert | radius 12 | 24 on the canvas, 8 inside a card |
| Checkbox lg | radius 6 | 4 |
| Modal Bottom Sheet, Date/Time picker | 8 top | 40 |
| Snackbar, Toast, Context Menu shadow | none in code | Floating |
| Bottom nav | Flat and Island exist | Island only for new work |
Preview the targets with `data-radius="target"` on `<html>` or a screen. Tell the user which mode you used.

## Open points to keep in mind
Gap between cards 8 vs 12 (use 8) · 48 Android targets not tokenised · bottom nav on drill-in screens undecided · 16/24 Semibold and 12/17 Regular styles proposed, not in library · List Section has no title slot (use a text label above) · Switch vs Switch / iOS in settings undecided · no module toolbar, action bar or Share sheet component in the library yet (compose them) · List Item Leading has no Checkbox type (checkbox trailing) · no pull-to-refresh indicator (platform default).
