import type { ExampleBlock } from '../../components/ExampleGallery'
import { phoneExample } from './device'

export const foundationExamples: Record<string, ExampleBlock[]> = {
  colour: [
    phoneExample('Roles in UI', {
      caption: 'Accent for the next step · status with icon + word',
      title: 'Colour',
      subtitle: 'Semantic roles',
      actions: '',
      body: `
        <div class="col gap-12">
          <div class="row gap-8 wrap">
            <button class="sk-btn">Save</button>
            <button class="sk-btn" data-intent="danger">Delete</button>
            <button class="sk-btn sk-btn--tertiary" data-intent="success">Mark paid</button>
          </div>
          <div class="row gap-8 wrap">
            <span class="sk-tag" data-intent="accent">Accent</span>
            <span class="sk-tag" data-intent="success"><i data-icon="check-circle"></i>Success</span>
            <span class="sk-tag" data-intent="warning"><i data-icon="alert-triangle"></i>Warning</span>
            <span class="sk-tag" data-intent="danger"><i data-icon="alert-circle"></i>Danger</span>
            <span class="sk-tag" data-intent="info"><i data-icon="info-circle"></i>Info</span>
            <span class="sk-tag" data-intent="neutral">Neutral</span>
          </div>
          <div class="sk-alert" data-intent="danger">
            <i data-icon="alert-circle"></i>
            <div class="sk-alert__content">
              <div class="sk-alert__heading">Payment failed</div>
              <div class="sk-alert__desc">Update your card to keep your plan.</div>
            </div>
          </div>
        </div>`,
    }),
    phoneExample('Surfaces & content', {
      caption: 'Canvas → default surface · content default / muted / subtle',
      title: 'Surfaces',
      subtitle: 'Plane → content',
      island: true,
      actions: '',
      body: `
        <div class="sk-card">
          <div class="sk-card__title">Ada Byron</div>
          <div class="sk-card__body">Lead · Acme Inc.</div>
          <div style="margin-top:8px;font:400 12px/17px var(--font-sans);color:var(--content-subtle)">Updated 2h ago</div>
        </div>
        <div class="sk-list-section" style="margin-top:16px">
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">GH</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Grace Hopper</span><span class="sk-list-item__subtitle">Customer · Yesterday</span></span></a>
        </div>`,
    }),
  ],

  typography: [
    phoneExample('Type scale in context', {
      caption: 'titleLg → bodyMd → label — components carry their type',
      title: 'Typography',
      subtitle: 'Scale in a screen',
      actions: '',
      body: `
        <div class="col gap-12">
          <div style="font:700 30px/38px var(--font-display);color:var(--content-default)">$12,480</div>
          <div style="font:600 20px/30px var(--font-display);color:var(--content-default)">Section title</div>
          <div style="font:400 16px/24px var(--font-sans);color:var(--content-default)">Body lg — long reading in threads and notes.</div>
          <div style="font:400 14px/20px var(--font-sans);color:var(--content-default)">Body md — rows, cards, summaries.</div>
          <div style="font:400 13px/18px var(--font-sans);color:var(--content-muted)">Body sm — supporting line under a name.</div>
          <div style="font:500 12px/17px var(--font-sans);color:var(--content-subtle)">Label md — status words, counts</div>
        </div>`,
    }),
    phoneExample('Weight & colour hierarchy', {
      caption: 'Semibold names · muted supporting · subtle metadata only',
      title: 'Inbox',
      subtitle: '24 unread',
      island: true,
      body: `
        <div class="sk-list-section">
          <a class="sk-list-item" href="#">
            <span class="sk-list-item__leading"><span class="sk-avatar">AB</span></span>
            <span class="sk-list-item__text">
              <span class="sk-list-item__title">Ada Byron</span>
              <span class="sk-list-item__subtitle">Asked about pricing · 2h ago</span>
            </span>
            <span class="sk-list-item__trailing"><span class="sk-tag sk-tag--sm" data-intent="success">Hot</span></span>
          </a>
          <a class="sk-list-item" href="#">
            <span class="sk-list-item__leading"><span class="sk-avatar">MR</span></span>
            <span class="sk-list-item__text">
              <span class="sk-list-item__title">Marcus Reed</span>
              <span class="sk-list-item__subtitle">Shared brand guidelines</span>
            </span>
            <span class="sk-list-item__trailing"><span style="font:400 12px/17px var(--font-sans);color:var(--content-subtle)">1h</span></span>
          </a>
        </div>`,
    }),
  ],

  spacing: [
    phoneExample('Screen margins & groups', {
      caption: '16 screen · 16 in cards · 8 between cards · 24 between groups',
      title: 'Spacing',
      subtitle: 'One scale, seven steps',
      actions: '',
      body: `
        <section class="sk-group">
          <h2 class="sk-group__title">Recent</h2>
          <div class="col gap-8">
            <div class="sk-card"><div class="sk-card__title">Card A</div><div class="sk-card__body">16 padding inside</div></div>
            <div class="sk-card"><div class="sk-card__title">Card B</div><div class="sk-card__body">8 between cards</div></div>
          </div>
        </section>
        <section class="sk-group" style="margin-top:24px">
          <h2 class="sk-group__title">Next group</h2>
          <div class="sk-card"><div class="sk-card__body">24 between groups</div></div>
        </section>`,
    }),
  ],

  radius: [
    phoneExample('Edge chrome', {
      caption: 'Header, docked nav, dividers, full-bleed media, flush rows → radius/none (0)',
      title: 'Contacts',
      subtitle: 'Edge chrome · 0',
      island: true,
      actions: `<button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>`,
      body: `
        <div style="margin:0 -16px -8px">
          <div style="height:120px;background:linear-gradient(135deg,#c5d4e8,#eff2f6);display:grid;place-content:center;font:500 12px/17px var(--font-sans);color:var(--content-muted)">Full-bleed media · 0</div>
        </div>
        <div class="sk-divider" style="margin:0 -16px"></div>
        <div class="sk-list-section">
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Flush row inside section · 0</span></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar">GH</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Grace Hopper</span><span class="sk-list-item__subtitle">Divider between rows · 0</span></span></a>
        </div>`,
    }),
    phoneExample('Small controls', {
      caption: 'Checkbox, tag default, compact fields, skeleton lines → radius/sm (4)',
      title: 'Small controls',
      subtitle: 'radius/sm · 4',
      actions: '',
      body: `
        <div class="col gap-16">
          <div class="row gap-12 wrap" style="align-items:center">
            <label class="sk-check"><input type="checkbox" class="sk-checkbox sk-checkbox--md" checked>Checkbox</label>
            <span class="sk-tag" data-intent="neutral">Tag default</span>
            <span class="sk-tag" data-intent="accent">Lead</span>
          </div>
          <label class="sk-field">
            <span class="sk-field__label">Compact field</span>
            <span class="sk-input" style="min-height:32px;padding:4px 10px;border-radius:4px;font:400 13px/18px var(--font-sans)"><input value="Compact · 4"></span>
          </label>
          <div class="col gap-8">
            <div style="font:500 12px/17px var(--font-sans);color:var(--content-muted)">Skeleton lines · 4</div>
            <div class="sk-skeleton" style="height:12px;width:100%;border-radius:4px"></div>
            <div class="sk-skeleton" style="height:12px;width:70%;border-radius:4px"></div>
            <div class="sk-skeleton" style="height:12px;width:45%;border-radius:4px"></div>
          </div>
        </div>`,
    }),
    phoneExample('Fields & inset blocks', {
      caption: 'Inputs, selects, OTP, choice cards, icon plates → radius/md (8)',
      title: 'Fields',
      subtitle: 'radius/md · 8',
      actions: '',
      body: `
        <div class="col gap-12">
          <label class="sk-field">
            <span class="sk-field__label">Text input</span>
            <span class="sk-input"><i data-icon="mail-01" data-size="20"></i><input placeholder="name@company.com"></span>
          </label>
          <div class="sk-field">
            <span class="sk-field__label">Select</span>
            <button class="sk-input sk-input--select" type="button"><span class="value placeholder">Choose city</span><i data-icon="chevron-down" data-size="20"></i></button>
          </div>
          <div>
            <span class="sk-field__label">OTP</span>
            <div class="row gap-8" style="margin-top:6px">
              <span class="sk-input" style="width:44px;height:44px;justify-content:center;padding:0"><input value="4" style="text-align:center;width:100%;border:0;background:transparent;font:600 18px/24px var(--font-display)"></span>
              <span class="sk-input" style="width:44px;height:44px;justify-content:center;padding:0"><input value="8" style="text-align:center;width:100%;border:0;background:transparent;font:600 18px/24px var(--font-display)"></span>
              <span class="sk-input is-focused" style="width:44px;height:44px;justify-content:center;padding:0"><input style="text-align:center;width:100%;border:0;background:transparent"></span>
              <span class="sk-input" style="width:44px;height:44px;padding:0"></span>
            </div>
          </div>
          <div class="row gap-8" style="align-items:center">
            <span class="sk-ficon"><i data-icon="users-01"></i></span>
            <span class="sk-ficon" data-intent="success"><i data-icon="check-circle"></i></span>
            <span class="sk-app-tile__plate"><i data-icon="zap" data-size="24"></i></span>
            <span style="font:400 12px/17px var(--font-sans);color:var(--content-muted)">Icon plates · 8</span>
          </div>
          <label class="sk-list-item" style="border:1px solid var(--accent-text);border-radius:8px;background:var(--surface-default);padding:12px 16px">
            <span class="sk-list-item__leading"><span class="sk-ficon sk-ficon--sm"><i data-icon="star-01"></i></span></span>
            <span class="sk-list-item__text"><span class="sk-list-item__title">Choice card</span><span class="sk-list-item__subtitle">Pro plan · radius 8</span></span>
            <span class="sk-list-item__trailing"><input type="checkbox" class="sk-checkbox" checked></span>
          </label>
        </div>`,
    }),
    phoneExample('Floating layers', {
      caption: 'Menus, snackbars, toasts, tooltips → radius/lg (16)',
      title: 'Floating',
      subtitle: 'radius/lg · 16',
      actions: `<button class="sk-action" aria-label="More"><i data-icon="dots-horizontal"></i></button>`,
      overlays: `
        <div class="sk-menu" style="position:absolute;top:130px;right:16px;width:220px;z-index:30">
          <button class="sk-menu__item"><i data-icon="edit-02"></i>Edit</button>
          <button class="sk-menu__item"><i data-icon="copy-01"></i>Duplicate</button>
          <div class="sk-menu__sep"></div>
          <button class="sk-menu__item sk-menu__item--danger"><i data-icon="trash-01"></i>Delete</button>
        </div>
        <div class="sk-snackbar" data-intent="success" style="position:absolute;left:16px;right:16px;bottom:48px;z-index:50">
          <i data-icon="check-circle"></i>
          <div class="sk-snackbar__text"><div class="sk-snackbar__title">Snackbar · 16</div></div>
          <button class="sk-snackbar__link">Undo</button>
        </div>`,
      body: `
        <div class="col gap-12" style="padding-top:8px">
          <div class="row gap-12" style="align-items:center">
            <button class="sk-action" aria-label="Info"><i data-icon="info-circle"></i></button>
            <span class="sk-tooltip">Tooltip · radius 16</span>
          </div>
          <div class="sk-snackbar sk-snackbar--desc" data-intent="info" style="position:relative">
            <i data-icon="info-circle"></i>
            <div class="sk-snackbar__text"><div class="sk-snackbar__title">Toast · system event</div><div class="sk-snackbar__desc">Synced just now</div></div>
          </div>
          <div class="sk-card"><div class="sk-card__body">Menu opens from header ···</div></div>
        </div>`,
    }),
    phoneExample('Surfaces', {
      caption: 'Cards, list sections, alerts → radius/surface (24). Dialogs → 16.',
      title: 'Surfaces',
      subtitle: '24 · dialog 16',
      actions: '',
      overlays: `
        <div class="sk-dialog-layer is-open">
          <div class="sk-dialog" data-intent="danger">
            <div class="sk-dialog__content">
              <div class="sk-dialog__title">Delete contact?</div>
              <div class="sk-dialog__desc">Dialog uses radius 16 — not surface 24.</div>
            </div>
            <div class="sk-dialog__actions">
              <button class="sk-btn sk-btn--secondary" data-intent="neutral">Cancel</button>
              <button class="sk-btn">Delete</button>
            </div>
          </div>
        </div>`,
      body: `
        <div class="col gap-12">
          <div class="sk-alert" data-intent="warning">
            <i data-icon="alert-triangle"></i>
            <div class="sk-alert__content">
              <div class="sk-alert__heading">Alert · surface</div>
              <div class="sk-alert__desc">Cards &amp; sections use 24</div>
            </div>
          </div>
          <div class="sk-card">
            <div class="sk-card__title">Card · 24</div>
            <div class="sk-card__body">Ada Byron · Lead</div>
          </div>
          <div class="sk-list-section">
            <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">List section · 24</span><span class="sk-list-item__subtitle">Grouped rows inside</span></span></div>
            <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Phone</span><span class="sk-list-item__subtitle">(346) 644-6298</span></span></div>
          </div>
        </div>`,
    }),
    phoneExample('Sheets & pills', {
      caption: 'Sheet top → radius/sheet (40). Buttons, avatars, badges, FAB → radius/full',
      title: 'Invoice #1042',
      subtitle: 'Jordan Lee · $240',
      actions: `<button class="sk-action" aria-label="Share"><i data-icon="share-07"></i></button>`,
      overlays: `
        <button class="sk-icon-btn sk-icon-btn--round sk-fab" aria-label="Add" style="bottom:280px"><i data-icon="plus"></i></button>
        <div class="sk-scrim is-open"></div>
        <div class="sk-sheet is-open" style="position:absolute;left:0;right:0;bottom:0">
          <div class="sk-sheet__grabber"></div>
          <div class="sk-sheet__header">
            <button class="sk-sheet__hbtn" aria-label="Close"><i data-icon="x-close"></i></button>
            <div class="sk-sheet__title-block"><div class="sk-sheet__title">Sheet · 40 top</div><div class="sk-sheet__subtitle">radius/sheet</div></div>
            <button class="sk-sheet__hbtn sk-sheet__hbtn--placeholder"></button>
          </div>
          <div class="sk-sheet__body">
            <div class="row gap-12 wrap" style="align-items:center;margin-bottom:16px">
              <span class="sk-avatar sk-avatar--lg">AB</span>
              <span class="sk-avatar">GH</span>
              <span class="sk-badge" style="min-width:20px;height:20px;padding:0 6px;font:600 11px/20px var(--font-sans)">3</span>
              <span class="sk-badge sk-badge--dot"></span>
            </div>
            <button class="sk-btn sk-btn--block">Button · full</button>
          </div>
        </div>`,
      body: `
        <div class="sk-card">
          <div class="sk-stat__label">Amount due</div>
          <div class="sk-stat__value">$240.00</div>
        </div>
        <div class="row gap-8" style="margin-top:16px;align-items:center">
          <button class="sk-btn">Pill button</button>
          <span class="sk-avatar">JL</span>
          <button class="sk-action" aria-label="Alerts"><i data-icon="bell-01"></i><span class="sk-badge">2</span></button>
        </div>`,
    }),
  ],

  elevation: [
    phoneExample('Flat vs lifted', {
      caption: 'Cards stay flat · buttons and floating layers lift',
      title: 'Elevation',
      subtitle: 'Tone before shadow',
      actions: `<button class="sk-action" aria-label="More"><i data-icon="dots-horizontal"></i></button>`,
      overlays: `
        <div class="sk-menu" style="position:absolute;top:140px;right:16px;width:220px;z-index:30">
          <button class="sk-menu__item"><i data-icon="edit-02"></i>Edit</button>
          <button class="sk-menu__item sk-menu__item--danger"><i data-icon="trash-01"></i>Delete</button>
        </div>
        <div class="sk-snackbar" data-intent="success" style="position:absolute;left:16px;right:16px;bottom:48px;z-index:50">
          <i data-icon="check-circle"></i>
          <div class="sk-snackbar__text"><div class="sk-snackbar__title">Floating snackbar</div></div>
          <button class="sk-snackbar__link">Undo</button>
        </div>`,
      body: `
        <div class="sk-card">
          <div class="sk-card__title">Flat card</div>
          <div class="sk-card__body">Tone only — white on grey canvas, no shadow.</div>
          <div style="margin-top:12px"><button class="sk-btn">Raised primary</button></div>
        </div>`,
    }),
  ],

  icons: [
    phoneExample('Sizes & featured icons', {
      caption: '16 / 20 / 24 / 32 · featured icons for empty and status',
      title: 'Icons',
      subtitle: 'Neutral by default',
      actions: `<button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>`,
      body: `
        <div class="col gap-16">
          <div class="row gap-12 wrap" style="align-items:center">
            <i data-icon="user-01" data-size="16"></i>
            <i data-icon="user-01" data-size="20"></i>
            <i data-icon="user-01" data-size="24"></i>
            <i data-icon="user-01" data-size="32"></i>
          </div>
          <div class="row gap-8 wrap">
            <span class="sk-ficon sk-ficon--sm"><i data-icon="users-01"></i></span>
            <span class="sk-ficon" data-intent="success"><i data-icon="check-circle"></i></span>
            <span class="sk-ficon sk-ficon--circle" data-intent="warning"><i data-icon="alert-triangle"></i></span>
            <span class="sk-ficon sk-ficon--outline" data-intent="danger"><i data-icon="trash-01"></i></span>
          </div>
          <div class="row gap-8">
            <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>
            <button class="sk-icon-btn" aria-label="Add"><i data-icon="plus"></i></button>
            <button class="sk-btn"><i data-icon="plus"></i>New contact</button>
          </div>
        </div>`,
    }),
  ],

  accessibility: [
    phoneExample('Targets & labels', {
      caption: '44×44 controls · every icon-only control has aria-label',
      title: 'Contacts',
      subtitle: '1,204 people',
      actions: `<button class="sk-action" aria-label="Add"><i data-icon="plus"></i></button>
        <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>`,
      island: true,
      body: `
        <div class="col gap-12">
          <div class="row gap-8 wrap">
            <span class="sk-tag" data-intent="danger"><i data-icon="alert-circle"></i>Overdue</span>
            <label class="sk-check"><input type="checkbox" class="sk-checkbox" checked>Remember me</label>
          </div>
          <div class="sk-list-section">
            <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Comfortable 56px row</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          </div>
        </div>`,
    }),
  ],

  states: [
    phoneExample('Default · pressed · disabled · error', {
      caption: 'Every interactive has a clear state language',
      title: 'States',
      subtitle: 'Controls',
      actions: '',
      body: `
        <div class="col gap-12">
          <div class="row gap-8 wrap">
            <button class="sk-btn">Default</button>
            <button class="sk-btn" disabled>Disabled</button>
            <button class="sk-btn sk-btn--secondary">Secondary</button>
          </div>
          <label class="sk-field">
            <span class="sk-field__label">Email</span>
            <span class="sk-input is-focused"><i data-icon="mail-01" data-size="20"></i><input value="ada@byron.co"></span>
          </label>
          <label class="sk-field is-error">
            <span class="sk-field__label">Phone</span>
            <span class="sk-input"><input value="+1 555"></span>
            <span class="sk-field__hint">Enter a full phone number</span>
          </label>
          <div class="row gap-12" style="align-items:center">
            <label class="sk-check"><input type="checkbox" class="sk-checkbox" checked>On</label>
            <label class="sk-check"><input type="checkbox" class="sk-checkbox" disabled>Disabled</label>
            <input type="checkbox" class="sk-switch" checked aria-label="On">
            <input type="checkbox" class="sk-switch" disabled aria-label="Off">
          </div>
        </div>`,
    }),
  ],

  motion: [
    phoneExample('Loading motion', {
      caption: 'Skeleton shimmer · progress · switch — purposeful, not decorative',
      title: 'Motion',
      subtitle: 'Feedback in time',
      actions: '',
      body: `
        <div class="col gap-16">
          <div class="row gap-12">
            <div class="sk-skeleton sk-skeleton--circle" style="width:48px;height:48px"></div>
            <div class="col gap-8 grow">
              <div class="sk-skeleton" style="height:14px;width:70%"></div>
              <div class="sk-skeleton" style="height:12px;width:40%"></div>
            </div>
          </div>
          <div class="row gap-12">
            <div class="sk-skeleton sk-skeleton--circle" style="width:48px;height:48px"></div>
            <div class="col gap-8 grow">
              <div class="sk-skeleton" style="height:14px;width:60%"></div>
              <div class="sk-skeleton" style="height:12px;width:35%"></div>
            </div>
          </div>
          <div class="sk-progress"><span style="width:62%"></span></div>
          <div class="row between" style="align-items:center">
            <span style="font:400 14px/20px var(--font-sans)">Push notifications</span>
            <input type="checkbox" class="sk-switch" checked aria-label="Toggle">
          </div>
        </div>`,
    }),
  ],

  gradients: [
    phoneExample('One gradient emphasis', {
      caption: 'Ask AI / hero — never for status or primary actions',
      title: 'Gradients',
      subtitle: 'One per screen',
      actions: '',
      body: `
        <div class="col gap-12">
          <div class="sk-card sk-gradient">
            <div style="font:600 16px/24px var(--font-sans)">Ask AI</div>
            <div class="sk-card__body" style="opacity:.9">Brand-following gradient · one per screen</div>
          </div>
          <button class="sk-btn sk-btn--block">Continue with Save (solid accent)</button>
          <div class="sk-alert" data-intent="success">
            <i data-icon="check-circle"></i>
            <div class="sk-alert__content">
              <div class="sk-alert__heading">Status stays solid</div>
              <div class="sk-alert__desc">Never use gradient for success or danger.</div>
            </div>
          </div>
        </div>`,
    }),
  ],

  'screen-anatomy': [
    phoneExample('Full screen anatomy', {
      caption: 'Status bar · Header sm · body · Island nav · home indicator',
      title: 'Contacts (1,204)',
      subtitle: 'All contacts',
      island: true,
      actions: `<button class="sk-action" aria-label="Add"><i data-icon="plus"></i></button>
        <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>`,
      body: `
        <div class="sk-switcher sk-switcher--block" role="tablist">
          <button class="sk-switcher__item" aria-selected="true">All</button>
          <button class="sk-switcher__item" aria-selected="false">Leads</button>
          <button class="sk-switcher__item" aria-selected="false">Customers</button>
        </div>
        <section class="sk-group">
          <h2 class="sk-group__title">Recent</h2>
          <div class="sk-list-section">
            <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Lead · 2h ago</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
            <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">GH</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Grace Hopper</span><span class="sk-list-item__subtitle">Customer · Yesterday</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
            <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">MK</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Maya Kim</span><span class="sk-list-item__subtitle">Sales · 3d ago</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          </div>
        </section>`,
    }),
  ],

  tablet: [
    {
      title: 'Size classes and margins',
      caption: 'Compact · medium · expanded — margins tinted',
      plain: true,
      html: `
        <div class="tablet-demo">
          <div class="tablet-demo__class">
            <div class="tablet-demo__frame tablet-demo__frame--compact">
              <div class="tablet-demo__margin"></div>
              <div class="tablet-demo__pane">
                <div class="tablet-demo__bar"></div>
                <div class="tablet-demo__rows"><i></i><i></i><i></i></div>
                <div class="tablet-demo__island tablet-demo__island--bottom"></div>
              </div>
              <div class="tablet-demo__margin"></div>
            </div>
            <span><strong>Compact</strong> &lt;600 · 16 margins · 1 pane</span>
          </div>
          <div class="tablet-demo__class">
            <div class="tablet-demo__frame tablet-demo__frame--medium">
              <div class="tablet-demo__margin"></div>
              <div class="tablet-demo__pane">
                <div class="tablet-demo__bar"></div>
                <div class="tablet-demo__rows"><i></i><i></i><i></i><i></i></div>
                <div class="tablet-demo__island tablet-demo__island--bottom tablet-demo__island--centred"></div>
              </div>
              <div class="tablet-demo__margin"></div>
            </div>
            <span><strong>Medium</strong> 600–839 · 24 margins · 1 pane</span>
          </div>
          <div class="tablet-demo__class">
            <div class="tablet-demo__frame tablet-demo__frame--expanded">
              <div class="tablet-demo__rail"></div>
              <div class="tablet-demo__margin"></div>
              <div class="tablet-demo__pane tablet-demo__pane--list">
                <div class="tablet-demo__bar"></div>
                <div class="tablet-demo__rows"><i class="is-selected"></i><i></i><i></i></div>
              </div>
              <div class="tablet-demo__gap"></div>
              <div class="tablet-demo__pane tablet-demo__pane--detail">
                <div class="tablet-demo__bar"></div>
                <div class="tablet-demo__detail"></div>
              </div>
              <div class="tablet-demo__margin"></div>
            </div>
            <span><strong>Expanded</strong> ≥840 · 24 · 2 panes · vertical island</span>
          </div>
        </div>`,
    },
    {
      title: 'List and detail side by side',
      caption: 'List pane 360 fixed · detail fills the rest · 24 between',
      plain: true,
      html: `
        <div class="tablet-demo tablet-demo--single">
          <div class="tablet-demo__frame tablet-demo__frame--split">
            <div class="tablet-demo__rail" title="Vertical island"></div>
            <div class="tablet-demo__margin"></div>
            <div class="tablet-demo__pane tablet-demo__pane--list">
              <div class="tablet-demo__bar"><span>Tables</span></div>
              <div class="tablet-demo__rows">
                <i></i><i class="is-selected"></i><i></i><i></i>
              </div>
            </div>
            <div class="tablet-demo__gap"></div>
            <div class="tablet-demo__pane tablet-demo__pane--detail">
              <div class="tablet-demo__bar"><span>Table 4</span></div>
              <div class="tablet-demo__detail">
                <b></b><b></b><b class="wide"></b>
              </div>
              <div class="tablet-demo__footer"><em></em></div>
            </div>
            <div class="tablet-demo__margin"></div>
          </div>
        </div>`,
    },
    {
      title: 'Sheets on a large screen',
      caption: 'From 600 · centred sheet, 640 wide at most',
      plain: true,
      html: `
        <div class="tablet-demo tablet-demo--single">
          <div class="tablet-demo__frame tablet-demo__frame--sheet">
            <div class="tablet-demo__scrim">
              <div class="tablet-demo__sheet">
                <div class="tablet-demo__bar"><span>Move table 4</span></div>
                <div class="tablet-demo__rows"><i></i><i></i><i></i></div>
                <div class="tablet-demo__footer"><em></em></div>
              </div>
            </div>
          </div>
        </div>`,
    },
    {
      title: 'Grids that grow',
      caption: 'Cards keep size · columns wrap · never sideways scroll',
      plain: true,
      html: `
        <div class="tablet-demo tablet-demo--grids">
          <div class="tablet-demo__grid-sample">
            <div class="tablet-demo__grid tablet-demo__grid--2"><i></i><i></i><i></i><i></i></div>
            <span>Compact · 2 cols</span>
          </div>
          <div class="tablet-demo__grid-sample">
            <div class="tablet-demo__grid tablet-demo__grid--3"><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <span>Medium · 3 cols</span>
          </div>
          <div class="tablet-demo__grid-sample">
            <div class="tablet-demo__grid tablet-demo__grid--4"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <span>Expanded · 4 cols</span>
          </div>
        </div>`,
    },
  ],
}
