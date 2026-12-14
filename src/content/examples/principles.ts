import type { ExampleBlock } from '../../components/ExampleGallery'
import { phoneExample } from './device'

/** Keys match principles[].number — '01' … '06' */
export const principleExamples: Record<string, ExampleBlock[]> = {
  '01': [
    phoneExample('Accent = the next step', {
      caption: 'One accent action. Status uses colour + icon + word.',
      title: 'Payment',
      subtitle: 'Invoice #1042',
      actions: '',
      body: `
        <div class="sk-alert" data-intent="danger">
          <i data-icon="alert-circle"></i>
          <div class="sk-alert__content">
            <div class="sk-alert__heading">Payment failed</div>
            <div class="sk-alert__desc">Update your card to keep your plan.</div>
          </div>
        </div>
        <div class="sk-card" style="margin-top:16px">
          <div class="sk-card__title">$240.00 due</div>
          <div class="sk-card__body">Visa ····4242 · declined</div>
        </div>
        <div class="col gap-8" style="margin-top:16px">
          <button class="sk-btn sk-btn--block">Update payment</button>
          <button class="sk-btn sk-btn--secondary sk-btn--block" data-intent="neutral">View invoice</button>
        </div>`,
    }),
    phoneExample('Meaning on a list row', {
      caption: 'Hot tag = status meaning · chevron = navigation — not decoration.',
      title: 'Contacts (1,204)',
      subtitle: 'All contacts',
      island: true,
      actions: `<button class="sk-action" aria-label="Add"><i data-icon="plus"></i></button>
        <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>`,
      body: `
        <div class="sk-list-section">
          <a class="sk-list-item" href="#">
            <span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">AB</span></span>
            <span class="sk-list-item__text">
              <span class="sk-list-item__title">Ada Byron</span>
              <span class="sk-list-item__subtitle">Asked about pricing · 2h ago</span>
            </span>
            <span class="sk-list-item__trailing"><span class="sk-tag sk-tag--sm" data-intent="success">Hot</span></span>
          </a>
          <a class="sk-list-item" href="#">
            <span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">GH</span></span>
            <span class="sk-list-item__text">
              <span class="sk-list-item__title">Grace Hopper</span>
              <span class="sk-list-item__subtitle">Customer · Yesterday</span>
            </span>
            <span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span>
          </a>
        </div>`,
    }),
  ],

  '02': [
    phoneExample('Same delete Dialog everywhere', {
      caption: 'Destructive confirmation always uses the same Dialog pattern.',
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
      body: `
        <div class="sk-card" style="text-align:center">
          <span class="sk-avatar sk-avatar--xl" style="margin:0 auto 12px">AB</span>
          <div class="sk-card__title">Ada Byron</div>
          <div class="sk-card__body">ada@byron.co</div>
        </div>`,
    }),
    phoneExample('Same list item pattern', {
      caption: 'Avatar · title · subtitle · trailing — reused on every record list.',
      title: 'Contacts',
      subtitle: 'Recent',
      island: true,
      body: `
        <div class="sk-list-section">
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">MK</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Maya Kim</span><span class="sk-list-item__subtitle">Sales</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">JO</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Jon Ortiz</span><span class="sk-list-item__subtitle">Support</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">BL</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Blake Lee</span><span class="sk-list-item__subtitle">Marketing</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
        </div>`,
    }),
  ],

  '03': [
    phoneExample('Hierarchy with type & colour', {
      caption: 'Weight and content colour before lines or boxes.',
      title: 'Pipeline',
      subtitle: 'This week',
      island: true,
      body: `
        <div style="padding:0 4px 16px">
          <div style="font:700 30px/38px var(--font-display);color:var(--content-default)">$12,480</div>
          <div style="font:400 13px/18px var(--font-sans);color:var(--content-muted);margin-top:4px">Revenue · last 7 days</div>
        </div>
        <section class="sk-group">
          <h2 class="sk-group__title">Recent deals</h2>
          <div class="sk-list-section">
            <a class="sk-list-item" href="#">
              <span class="sk-list-item__text">
                <span class="sk-list-item__title">Acme Inc.</span>
                <span class="sk-list-item__subtitle">Proposal sent</span>
              </span>
              <span class="sk-list-item__trailing"><span style="font:600 14px/20px var(--font-sans)">$4,200</span></span>
            </a>
            <a class="sk-list-item" href="#">
              <span class="sk-list-item__text">
                <span class="sk-list-item__title">Northwind</span>
                <span class="sk-list-item__subtitle">Discovery</span>
              </span>
              <span class="sk-list-item__trailing"><span style="font:600 14px/20px var(--font-sans)">$1,800</span></span>
            </a>
          </div>
        </section>`,
    }),
    phoneExample('Space before dividers', {
      caption: 'Groups separated by 24px gap — no nested boxes.',
      title: 'Profile',
      subtitle: 'Your account',
      actions: '',
      body: `
        <div class="col" style="gap:24px">
          <div class="sk-list-section">
            <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Display name</span><span class="sk-list-item__subtitle">Saurav S.</span></span></div>
            <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Role</span><span class="sk-list-item__subtitle">Designer</span></span></div>
          </div>
          <div class="sk-list-section">
            <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Language</span></span><span class="sk-list-item__trailing"><span class="sk-list-item__value">English</span><i data-icon="chevron-right"></i></span></a>
            <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Theme</span></span><span class="sk-list-item__trailing"><span class="sk-list-item__value">System</span><i data-icon="chevron-right"></i></span></a>
          </div>
        </div>`,
    }),
  ],

  '04': [
    phoneExample('Fixed spacing & radius', {
      caption: '16 screen margin · 8 between cards · 24 radius on surfaces.',
      title: 'Spacing',
      subtitle: 'Predictable geometry',
      actions: '',
      body: `
        <section class="sk-group">
          <h2 class="sk-group__title">Recent</h2>
          <div class="col gap-8">
            <div class="sk-card"><div class="sk-card__title">Card A</div><div class="sk-card__body">16 padding · radius 24</div></div>
            <div class="sk-card"><div class="sk-card__title">Card B</div><div class="sk-card__body">8 between cards</div></div>
          </div>
        </section>
        <section class="sk-group" style="margin-top:24px">
          <h2 class="sk-group__title">Next group</h2>
          <div class="sk-card"><div class="sk-card__body">24 between groups · 44 min tap</div></div>
        </section>
        <div style="margin-top:16px"><button class="sk-btn sk-btn--block">Pill radius · full</button></div>`,
    }),
    phoneExample('44×44 targets', {
      caption: 'Every control keeps a 44pt hit area — even icon-only actions.',
      title: 'Contacts',
      subtitle: '1,204 people',
      actions: `<button class="sk-action" aria-label="Add"><i data-icon="plus"></i></button>
        <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>`,
      island: true,
      body: `
        <div class="sk-list-section">
          <a class="sk-list-item" href="#"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">AB</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Row height ≥ 56</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
        </div>`,
    }),
  ],

  '05': [
    phoneExample('Colour + word + target size', {
      caption: 'Never colour alone. Labels on every icon-only control.',
      title: 'Accessibility',
      subtitle: 'Every state & theme',
      actions: '',
      body: `
        <div class="col gap-12">
          <div class="sk-alert" data-intent="warning">
            <i data-icon="alert-triangle"></i>
            <div class="sk-alert__content">
              <div class="sk-alert__heading">Trial ends in 3 days</div>
              <div class="sk-alert__desc">Upgrade to keep your data.</div>
            </div>
          </div>
          <div class="row gap-8 wrap">
            <span class="sk-tag" data-intent="danger"><i data-icon="alert-circle"></i>Overdue</span>
            <span class="sk-tag" data-intent="success"><i data-icon="check-circle"></i>Paid</span>
            <span class="sk-tag" data-intent="info"><i data-icon="info-circle"></i>Info</span>
          </div>
          <button class="sk-btn sk-btn--block">Continue</button>
          <button class="sk-btn sk-btn--secondary sk-btn--block" data-intent="neutral">Not now</button>
        </div>`,
    }),
    phoneExample('Error with how-to-fix', {
      caption: 'Visible focus, clear errors, all four colour modes.',
      title: 'Sign in',
      actions: '',
      body: `
        <div class="col gap-12">
          <label class="sk-field is-error">
            <span class="sk-field__label">Email</span>
            <span class="sk-input"><input value="not-an-email" aria-invalid="true"></span>
            <span class="sk-field__hint">Enter a valid email address</span>
          </label>
          <label class="sk-field">
            <span class="sk-field__label">Password</span>
            <span class="sk-input"><input type="password" value="••••••••"></span>
          </label>
          <button class="sk-btn sk-btn--block">Sign in</button>
        </div>`,
    }),
  ],

  '06': [
    phoneExample('Guide = Figma = Code', {
      caption: 'One approved pattern — header sm, list section, island nav.',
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
          </div>
        </section>`,
    }),
    phoneExample('Approved feedback surface', {
      caption: 'Snackbar after save — same component the guide, Figma, and code ship.',
      title: 'Contact',
      subtitle: 'Ada Byron',
      actions: '',
      overlays: `
        <div class="sk-snackbar is-open" data-intent="success" style="position:absolute;left:16px;right:16px;bottom:48px;z-index:50">
          <i data-icon="check-circle"></i>
          <div class="sk-snackbar__text"><div class="sk-snackbar__title">Contact saved</div></div>
          <button class="sk-snackbar__link">Undo</button>
        </div>`,
      body: `
        <div class="sk-list-section">
          <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Email</span><span class="sk-list-item__subtitle">ada@byron.co</span></span></div>
          <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Phone</span><span class="sk-list-item__subtitle">(346) 644-6298</span></span></div>
        </div>
        <button class="sk-btn sk-btn--block" style="margin-top:16px">Save</button>`,
    }),
  ],
}
