import type { ExampleBlock } from '../../components/ExampleGallery'
import { phoneExample } from './device'

export const patternExamples: Record<string, ExampleBlock[]> = {
  feedback: [
    phoneExample('Alert — stays until fixed', {
      caption: 'Problem tied to the screen — colour + icon + words',
      title: 'Billing',
      subtitle: 'Your plan',
      actions: '',
      body: `
        <div class="sk-alert" data-intent="danger">
          <i data-icon="alert-circle"></i>
          <div class="sk-alert__content">
            <div class="sk-alert__heading">Payment failed</div>
            <div class="sk-alert__desc">Update your card to keep your plan active.</div>
            <div class="sk-alert__actions"><button class="sk-btn sk-btn--link">Dismiss</button><button class="sk-btn sk-btn--link">Update card</button></div>
          </div>
          <i data-icon="x-close" data-size="20" class="sk-alert__close"></i>
        </div>
        <div class="sk-card" style="margin-top:16px">
          <div class="sk-card__title">Pro · $29/mo</div>
          <div class="sk-card__body">Next invoice · Apr 14</div>
        </div>`,
    }),
    phoneExample('Snackbar — confirm with Undo', {
      caption: 'Person-triggered confirmation · one snackbar at a time',
      title: 'Contacts',
      subtitle: 'Ada Byron',
      actions: '',
      overlays: `
        <div class="sk-snackbar" data-intent="success" style="position:absolute;left:16px;right:16px;bottom:48px;z-index:50">
          <i data-icon="check-circle"></i>
          <div class="sk-snackbar__text"><div class="sk-snackbar__title">Contact saved</div></div>
          <button class="sk-snackbar__link">Undo</button>
          <i data-icon="x-close" data-size="16" class="sk-snackbar__close"></i>
        </div>`,
      body: `
        <div class="sk-list-section">
          <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Email</span><span class="sk-list-item__subtitle">ada@byron.co</span></span></div>
          <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Phone</span><span class="sk-list-item__subtitle">(346) 644-6298</span></span></div>
        </div>`,
    }),
    phoneExample('Toast · Tooltip', {
      caption: 'Toast = system event · Tooltip = explain a control',
      title: 'Sync',
      subtitle: 'Contacts',
      actions: `<button class="sk-action" aria-label="Info"><i data-icon="info-circle"></i></button>`,
      overlays: `
        <div class="sk-snackbar sk-snackbar--desc" data-intent="info" style="position:absolute;left:16px;right:16px;bottom:48px;z-index:50">
          <i data-icon="info-circle"></i>
          <div class="sk-snackbar__text"><div class="sk-snackbar__title">Contacts synced</div><div class="sk-snackbar__desc">1,204 records updated.</div></div>
        </div>`,
      body: `
        <div class="row gap-12" style="align-items:center;padding:8px 0">
          <button class="sk-action" aria-label="Info"><i data-icon="info-circle"></i></button>
          <span class="sk-tooltip">Visible to your team only</span>
        </div>
        <div class="sk-list-section">
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Synced just now</span></span></a>
        </div>`,
    }),
  ],

  choosing: [
    phoneExample('Switcher · Tabs · Chips · Radio · Select', {
      caption: 'Match control to option count and job',
      title: 'Pipeline',
      subtitle: 'Choose a view',
      island: true,
      body: `
        <div class="col gap-16">
          <div class="sk-switcher" role="tablist">
            <button class="sk-switcher__item" aria-selected="true">Day</button>
            <button class="sk-switcher__item" aria-selected="false">Week</button>
            <button class="sk-switcher__item" aria-selected="false">Month</button>
          </div>
          <div class="sk-tabs" role="tablist">
            <button class="sk-tab" aria-selected="true">All</button>
            <button class="sk-tab" aria-selected="false">Open</button>
            <button class="sk-tab" aria-selected="false">Won</button>
          </div>
          <div class="row wrap gap-8">
            <button class="sk-tag sk-tag--lg sk-tag--solid sk-tag--rounded" data-intent="neutral" aria-pressed="true">Unread</button>
            <button class="sk-tag sk-tag--lg sk-tag--outlined sk-tag--rounded" data-intent="neutral" aria-pressed="false">Mine</button>
            <button class="sk-tag sk-tag--lg sk-tag--outlined sk-tag--rounded" data-intent="neutral" aria-pressed="false">Starred</button>
          </div>
          <label class="sk-check"><input type="radio" name="plan" class="sk-radio" checked>Monthly</label>
          <label class="sk-check"><input type="radio" name="plan" class="sk-radio">Yearly</label>
          <div class="sk-field">
            <span class="sk-field__label">City (6+ → Select)</span>
            <button class="sk-input sk-input--select" type="button"><span class="value placeholder">Choose city</span><i data-icon="chevron-down" data-size="20"></i></button>
          </div>
        </div>`,
    }),
  ],

  overlays: [
    phoneExample('Dialog — 1 question, 1–2 answers', {
      caption: '311 wide · verbs as labels · scrim = Cancel',
      title: 'Ada Byron',
      subtitle: 'Lead · Acme Inc.',
      actions: `<button class="sk-action" aria-label="More"><i data-icon="dots-horizontal"></i></button>`,
      overlays: `
        <div class="sk-dialog-layer is-open">
          <div class="sk-dialog" data-intent="danger">
            <div class="sk-dialog__content">
              <div class="sk-dialog__title">Delete Ada Byron?</div>
              <div class="sk-dialog__desc">This can’t be undone.</div>
            </div>
            <div class="sk-dialog__actions">
              <button class="sk-btn sk-btn--secondary" data-intent="neutral">Cancel</button>
              <button class="sk-btn">Delete</button>
            </div>
          </div>
        </div>`,
      body: `<div class="sk-card" style="text-align:center"><span class="sk-avatar sk-avatar--xl" style="margin:0 auto 12px">AB</span><div class="sk-card__title">Ada Byron</div></div>`,
    }),
    phoneExample('Bottom sheet — lists & several answers', {
      caption: 'Main action in the footer — never stack sheets',
      title: 'Opportunity',
      subtitle: 'Acme Inc.',
      actions: '',
      overlays: `
        <div class="sk-scrim is-open"></div>
        <div class="sk-sheet is-open" style="position:absolute;left:0;right:0;bottom:0">
          <div class="sk-sheet__grabber"></div>
          <div class="sk-sheet__header">
            <button class="sk-sheet__hbtn" aria-label="Close"><i data-icon="x-close"></i></button>
            <div class="sk-sheet__title-block"><div class="sk-sheet__title">Assign to</div><div class="sk-sheet__subtitle">12 team members</div></div>
            <button class="sk-sheet__hbtn sk-sheet__hbtn--placeholder"></button>
          </div>
          <div class="sk-sheet__body">
            <label class="sk-list-item"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">MK</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Maya Kim</span><span class="sk-list-item__subtitle">Sales</span></span><span class="sk-list-item__trailing"><input type="radio" name="a" class="sk-radio" checked></span></label>
            <label class="sk-list-item"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">JO</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Jon Ortiz</span><span class="sk-list-item__subtitle">Support</span></span><span class="sk-list-item__trailing"><input type="radio" name="a" class="sk-radio"></span></label>
          </div>
          <div class="sk-sheet__footer"><button class="sk-btn sk-btn--block">Assign</button></div>
        </div>`,
      body: `<div class="sk-card"><div class="sk-card__title">Owner</div><div class="sk-card__body">Unassigned</div></div>`,
    }),
    phoneExample('Context menu — 2–7 item actions', {
      caption: 'Actions on one item — not for forms or long lists',
      title: 'Ada Byron',
      subtitle: 'Lead · Acme Inc.',
      actions: `<button class="sk-action" aria-label="More"><i data-icon="dots-horizontal"></i></button>`,
      overlays: `
        <div class="sk-menu" style="position:absolute;top:130px;right:16px;width:220px;z-index:30">
          <button class="sk-menu__item"><i data-icon="edit-02"></i>Edit</button>
          <button class="sk-menu__item"><i data-icon="copy-01"></i>Duplicate</button>
          <button class="sk-menu__item"><i data-icon="share-07"></i>Share</button>
          <div class="sk-menu__sep"></div>
          <button class="sk-menu__item sk-menu__item--danger"><i data-icon="trash-01"></i>Delete</button>
        </div>`,
      body: `
        <div class="sk-card" style="text-align:center">
          <span class="sk-avatar sk-avatar--xl" style="margin:0 auto 12px">AB</span>
          <div class="sk-card__title">Ada Byron</div>
          <div class="sk-card__body">ada@byron.co</div>
        </div>`,
    }),
  ],

  lists: [
    phoneExample('List items — long scrolling set', {
      caption: 'One row size · one kind of content',
      title: 'Contacts (1,204)',
      subtitle: 'All contacts',
      island: true,
      actions: `<button class="sk-action" aria-label="Add"><i data-icon="plus"></i></button>
        <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>`,
      body: `
        <div class="sk-list-section">
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Lead · 2h ago</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">GH</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Grace Hopper</span><span class="sk-list-item__subtitle">Customer · Yesterday</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">MK</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Maya Kim</span><span class="sk-list-item__subtitle">Sales · 3d ago</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
        </div>`,
    }),
    phoneExample('List section — settings / fields', {
      caption: 'Short grouped rows — not a long scrolling directory',
      title: 'Settings',
      subtitle: 'Preferences',
      actions: '',
      body: `
        <div class="sk-list-section">
          <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Wi-Fi</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-switch" checked></span></div>
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Language</span></span><span class="sk-list-item__trailing"><span class="sk-list-item__value">English</span><i data-icon="chevron-right"></i></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Theme</span></span><span class="sk-list-item__trailing"><span class="sk-list-item__value">System</span><i data-icon="chevron-right"></i></span></a>
        </div>`,
    }),
    phoneExample('Card — mixed summary', {
      caption: 'Text, numbers, actions, media — not a plain list of records',
      title: 'Dashboard',
      subtitle: 'This week',
      island: true,
      body: `
        <div class="sk-grid-2">
          <div class="sk-stat"><span class="row between"><span class="sk-stat__label">Revenue</span><span class="sk-ficon sk-ficon--sm" data-intent="success"><i data-icon="currency-dollar"></i></span></span><span class="sk-stat__value">$12.4k</span><span class="sk-stat__delta">+8% vs last week</span></div>
          <div class="sk-stat"><span class="row between"><span class="sk-stat__label">New leads</span><span class="sk-ficon sk-ficon--sm"><i data-icon="users-plus"></i></span></span><span class="sk-stat__value">38</span><span class="sk-stat__delta">+5 today</span></div>
        </div>
        <div class="sk-card" style="margin-top:16px">
          <div class="sk-card__title">Ada Byron</div>
          <div class="sk-card__body">Lead · Acme Inc. · $4,200</div>
          <div style="margin-top:12px"><button class="sk-btn sk-btn--sm">Open deal</button></div>
        </div>`,
    }),
  ],

  navigation: [
    phoneExample('Header sm + Island nav', {
      caption: 'Island for top-level · Header sm on every screen · Tabs under header',
      title: 'Contacts (1,204)',
      subtitle: 'All contacts',
      island: true,
      actions: `<button class="sk-action" aria-label="Add"><i data-icon="plus"></i></button>
        <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>`,
      body: `
        <div class="sk-tabs" role="tablist">
          <button class="sk-tab" aria-selected="true">All</button>
          <button class="sk-tab" aria-selected="false">Leads</button>
          <button class="sk-tab" aria-selected="false">Customers</button>
        </div>
        <div class="sk-list-section">
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Lead · 2h ago</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">GH</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Grace Hopper</span><span class="sk-list-item__subtitle">Customer · Yesterday</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
        </div>`,
    }),
    phoneExample('Drill-in with parent subtitle', {
      caption: 'Subtitle names the parent · Back keeps scroll & filters',
      title: 'Ada Byron',
      subtitle: 'Lead · Acme Inc.',
      actions: `<button class="sk-action" aria-label="More"><i data-icon="dots-horizontal"></i></button>`,
      body: `
        <div class="sk-card" style="text-align:center">
          <span class="sk-avatar sk-avatar--xl" style="margin:0 auto 12px">AB</span>
          <div class="sk-card__title">Ada Byron</div>
          <div class="sk-card__body">ada@byron.co</div>
        </div>
        <div class="sk-list-section" style="margin-top:16px">
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Phone</span><span class="sk-list-item__subtitle">(346) 644-6298</span></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Company</span><span class="sk-list-item__subtitle">Acme Inc.</span></span></a>
        </div>`,
    }),
  ],

  forms: [
    phoneExample('One-column form', {
      caption: 'Labels above · errors with how-to-fix · Save in reach',
      title: 'New contact',
      subtitle: 'Required fields marked',
      actions: '',
      body: `
        <div class="col gap-12">
          <label class="sk-field">
            <span class="sk-field__label">Full name<span class="req">*</span></span>
            <span class="sk-input"><input placeholder="Ada Byron"></span>
          </label>
          <label class="sk-field">
            <span class="sk-field__label">Email<span class="req">*</span></span>
            <span class="sk-input"><i data-icon="mail-01" data-size="20"></i><input placeholder="name@company.com"></span>
            <span class="sk-field__hint">We’ll send the invoice here</span>
          </label>
          <label class="sk-field is-error">
            <span class="sk-field__label">Phone</span>
            <span class="sk-input"><input value="+1 555"></span>
            <span class="sk-field__hint">Enter a full phone number including area code</span>
          </label>
          <button class="sk-btn sk-btn--block">Save contact</button>
        </div>`,
    }),
  ],

  'empty-loading-error': [
    phoneExample('Loading — skeletons', {
      caption: 'Preserve layout while content loads',
      title: 'Contacts',
      subtitle: 'Loading…',
      island: true,
      actions: '',
      body: `
        <div class="col gap-12">
          <div class="row gap-12"><div class="sk-skeleton sk-skeleton--circle" style="width:48px;height:48px"></div><div class="col gap-8 grow"><div class="sk-skeleton" style="height:14px;width:70%"></div><div class="sk-skeleton" style="height:12px;width:40%"></div></div></div>
          <div class="row gap-12"><div class="sk-skeleton sk-skeleton--circle" style="width:48px;height:48px"></div><div class="col gap-8 grow"><div class="sk-skeleton" style="height:14px;width:60%"></div><div class="sk-skeleton" style="height:12px;width:35%"></div></div></div>
          <div class="row gap-12"><div class="sk-skeleton sk-skeleton--circle" style="width:48px;height:48px"></div><div class="col gap-8 grow"><div class="sk-skeleton" style="height:14px;width:55%"></div><div class="sk-skeleton" style="height:12px;width:30%"></div></div></div>
        </div>`,
    }),
    phoneExample('Empty — what appears + action', {
      caption: 'Explain what’s missing and how to start',
      title: 'Contacts',
      subtitle: '0 people',
      island: true,
      actions: `<button class="sk-action" aria-label="Add"><i data-icon="plus"></i></button>`,
      body: `
        <div class="sk-empty" style="margin:48px auto 0">
          <span class="sk-ficon sk-ficon--md sk-ficon--circle"><i data-icon="users-01"></i></span>
          <div class="sk-empty__content"><div class="sk-empty__title">No contacts yet</div><div class="sk-empty__desc">Import a CSV or add your first contact.</div></div>
          <div class="sk-empty__actions"><button class="sk-btn sk-btn--secondary sk-btn--sm">Import CSV</button><button class="sk-btn sk-btn--sm">Add contact</button></div>
        </div>`,
    }),
    phoneExample('Error — keep content + Alert', {
      caption: 'Don’t blank the screen — keep last data and offer retry',
      title: 'Contacts',
      subtitle: 'All contacts',
      island: true,
      body: `
        <div class="sk-alert sk-alert--inline" data-intent="danger"><i data-icon="alert-circle"></i><div class="sk-alert__content"><div class="sk-alert__heading">Couldn’t refresh</div><div class="sk-alert__desc">Showing last updated data · Try again</div></div></div>
        <div class="sk-list-section" style="margin-top:12px">
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Still visible</span></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar">GH</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Grace Hopper</span><span class="sk-list-item__subtitle">Still visible</span></span></a>
        </div>`,
    }),
  ],

  'search-filter': [
    phoneExample('Search + filter chips', {
      caption: 'Search field · solid chips for active filters · Clear all',
      title: 'Contacts',
      subtitle: '24 results',
      island: true,
      actions: '',
      body: `
        <div class="col gap-12">
          <span class="sk-input sk-input--search"><i data-icon="search-lg" data-size="20"></i><input placeholder="Search contacts" value="Ada"></span>
          <div class="row wrap gap-8" style="align-items:center">
            <button class="sk-tag sk-tag--lg sk-tag--solid sk-tag--rounded" data-intent="neutral" aria-pressed="true">Unread</button>
            <button class="sk-tag sk-tag--lg sk-tag--outlined sk-tag--rounded" data-intent="neutral"><i data-icon="filter-lines"></i>Filters · 2</button>
            <button class="sk-btn sk-btn--link sk-btn--sm">Clear all</button>
          </div>
          <div class="sk-list-section">
            <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Lead · 2h ago</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          </div>
        </div>`,
    }),
  ],

  'bulk-selection': [
    phoneExample('Selection mode', {
      caption: 'Header shows count · checkboxes on rows · bulk actions below',
      title: '3 selected',
      subtitle: 'Contacts',
      actions: `<button class="sk-action" aria-label="Select all"><i data-icon="check-done-01"></i></button>`,
      body: `
        <div class="sk-list-section">
          <label class="sk-list-item"><span class="sk-list-item__leading"><span class="sk-avatar">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-checkbox" checked></span></label>
          <label class="sk-list-item"><span class="sk-list-item__leading"><span class="sk-avatar">GH</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Grace Hopper</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-checkbox" checked></span></label>
          <label class="sk-list-item"><span class="sk-list-item__leading"><span class="sk-avatar">MK</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Maya Kim</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-checkbox" checked></span></label>
        </div>
        <div class="row gap-8" style="margin-top:16px">
          <button class="sk-btn sk-btn--secondary sk-btn--block">Archive</button>
          <button class="sk-btn sk-btn--block" data-intent="danger">Delete</button>
        </div>`,
    }),
  ],

  destructive: [
    phoneExample('Undoable → Snackbar', {
      caption: 'Act first, then offer Undo — no dialog needed',
      title: 'Inbox',
      subtitle: 'Conversations',
      island: true,
      overlays: `
        <div class="sk-snackbar" data-intent="neutral" style="position:absolute;left:16px;right:16px;bottom:140px;z-index:50">
          <i data-icon="archive"></i>
          <div class="sk-snackbar__text"><div class="sk-snackbar__title">3 conversations archived</div></div>
          <button class="sk-snackbar__link">Undo</button>
        </div>`,
      body: `
        <div class="sk-list-section">
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar">JO</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Jon Ortiz</span><span class="sk-list-item__subtitle">Still in inbox</span></span></a>
        </div>`,
    }),
    phoneExample('Irreversible → Dialog first', {
      caption: 'Ask before permanent delete — explain what is lost',
      title: 'Ada Byron',
      subtitle: 'Lead · Acme Inc.',
      actions: `<button class="sk-action" aria-label="More"><i data-icon="dots-horizontal"></i></button>`,
      overlays: `
        <div class="sk-dialog-layer is-open">
          <div class="sk-dialog" data-intent="danger">
            <div class="sk-dialog__content">
              <div class="sk-dialog__title">Delete Ada Byron?</div>
              <div class="sk-dialog__desc">Her 24 conversations and notes will be deleted too. This can’t be undone.</div>
            </div>
            <div class="sk-dialog__actions">
              <button class="sk-btn sk-btn--secondary" data-intent="neutral">Cancel</button>
              <button class="sk-btn">Delete</button>
            </div>
          </div>
        </div>`,
      body: `<div class="sk-card" style="text-align:center"><span class="sk-avatar sk-avatar--xl" style="margin:0 auto 12px">AB</span><div class="sk-card__title">Ada Byron</div></div>`,
    }),
  ],

  'list-detail': [
    phoneExample('List → detail', {
      caption: 'Drill-in detail with parent in the subtitle',
      title: 'Ada Byron',
      subtitle: 'Lead · Acme Inc.',
      actions: `<button class="sk-action" aria-label="More"><i data-icon="dots-horizontal"></i></button>`,
      body: `
        <div class="sk-card" style="text-align:center">
          <span class="sk-avatar sk-avatar--xl" style="margin:0 auto 12px">AB</span>
          <div class="sk-card__title">Ada Byron</div>
          <div class="sk-card__body">ada@byron.co</div>
        </div>
        <div class="sk-list-section" style="margin-top:16px">
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Phone</span><span class="sk-list-item__subtitle">(346) 644-6298</span></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Company</span><span class="sk-list-item__subtitle">Acme Inc.</span></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Owner</span><span class="sk-list-item__subtitle">Maya Kim</span></span></a>
        </div>
        <button class="sk-btn sk-btn--block" style="margin-top:16px">Message</button>`,
    }),
    phoneExample('Source list', {
      caption: 'Same list pattern that led into the detail',
      title: 'Contacts (1,204)',
      subtitle: 'All contacts',
      island: true,
      body: `
        <div class="sk-list-section">
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Lead · 2h ago</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">GH</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Grace Hopper</span><span class="sk-list-item__subtitle">Customer · Yesterday</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
        </div>`,
    }),
  ],

  settings: [
    phoneExample('Settings — switches apply immediately', {
      caption: 'Grouped list sections · switches need no Save',
      title: 'Settings',
      subtitle: 'Acme Salon',
      actions: '',
      island: true,
      body: `
        <div class="sk-list-section">
          <div class="sk-list-item"><span class="sk-list-item__leading"><span class="sk-ficon"><i data-icon="bell-01"></i></span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Push notifications</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-switch" checked></span></div>
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-ficon" data-intent="success"><i data-icon="lock-01"></i></span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Security</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-ficon" data-intent="warning"><i data-icon="credit-card-01"></i></span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Billing</span></span><span class="sk-list-item__trailing"><span class="sk-list-item__value">Pro</span><i data-icon="chevron-right"></i></span></a>
        </div>
        <button class="sk-btn sk-btn--block sk-btn--secondary" data-intent="danger" style="margin-top:24px"><i data-icon="log-out-01"></i>Log out</button>`,
    }),
  ],

  'share-sheet': [
    phoneExample('HighLevel share sheet', {
      caption: 'Link to a contact · channel tiles · message · Send in footer',
      title: 'Invoice #1042',
      subtitle: 'Jordan Lee · $240.00',
      actions: `<button class="sk-action" aria-label="Share"><i data-icon="share-07"></i></button>`,
      overlays: `
        <div class="sk-scrim is-open"></div>
        <div class="sk-sheet is-open" style="position:absolute;left:0;right:0;bottom:0">
          <div class="sk-sheet__grabber"></div>
          <div class="sk-sheet__header">
            <button class="sk-sheet__hbtn" aria-label="Close"><i data-icon="x-close"></i></button>
            <div class="sk-sheet__title-block"><div class="sk-sheet__title">Share payment link</div><div class="sk-sheet__subtitle">Jordan Lee · $240.00</div></div>
            <button class="sk-sheet__hbtn sk-sheet__hbtn--placeholder"></button>
          </div>
          <div class="sk-sheet__body">
            <div class="sk-share">
              <div class="sk-share__link"><span class="sk-share__url">pay.gohighlevel.com/i/inv-1042</span><button class="sk-btn sk-btn--secondary sk-btn--sm"><i data-icon="copy-01"></i>Copy</button></div>
              <div class="sk-share__channels"><span class="sk-share__label">Send with</span>
                <div class="sk-share__row">
                  <button class="sk-share__tile" aria-pressed="true"><span class="sk-ficon sk-ficon--md sk-ficon--circle"><i data-icon="message-chat-circle"></i></span>SMS</button>
                  <button class="sk-share__tile"><span class="sk-ficon sk-ficon--md sk-ficon--circle"><i data-icon="mail-01"></i></span>Email</button>
                  <button class="sk-share__tile"><span class="sk-ficon sk-ficon--md sk-ficon--circle"><i data-icon="phone"></i></span>WhatsApp</button>
                  <button class="sk-share__tile"><span class="sk-ficon sk-ficon--md sk-ficon--circle"><i data-icon="dots-horizontal"></i></span>More</button>
                </div>
              </div>
              <label class="sk-field"><span class="sk-field__label">Message</span><span class="sk-input"><textarea rows="2">Hi Jordan, here’s your payment link for invoice #1042.</textarea></span></label>
            </div>
          </div>
          <div class="sk-sheet__footer"><button class="sk-btn sk-btn--block">Send by SMS</button></div>
        </div>`,
      body: `<div class="sk-card"><div class="sk-stat__label">Amount due</div><div class="sk-stat__value">$240.00</div></div>`,
    }),
  ],
}
