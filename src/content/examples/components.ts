import type { ExampleBlock } from '../../components/ExampleGallery'

/** Rich kit-based UI examples keyed by component slug */
export const componentExamples: Record<string, ExampleBlock[]> = {
  icon: [
    {
      title: 'Standard sizes',
      html: `<div class="row gap-12 wrap"><i data-icon="user-01" data-size="16"></i><i data-icon="user-01" data-size="20"></i><i data-icon="user-01" data-size="24"></i><i data-icon="user-01" data-size="32"></i><i data-icon="user-01" data-size="40"></i></div>`,
    },
    {
      title: 'Featured icons · intents',
      html: `<div class="row gap-8 wrap">
        <span class="sk-ficon"><i data-icon="user-01"></i></span>
        <span class="sk-ficon sk-ficon--circle" data-intent="success"><i data-icon="check-circle"></i></span>
        <span class="sk-ficon sk-ficon--outline" data-intent="danger"><i data-icon="alert-circle"></i></span>
        <span class="sk-ficon" data-intent="warning"><i data-icon="alert-triangle"></i></span>
        <span class="sk-ficon" data-intent="info"><i data-icon="info-circle"></i></span>
        <span class="sk-ficon" data-intent="neutral"><i data-icon="bell-01"></i></span>
      </div>`,
    },
  ],
  text: [
    {
      title: 'Scale',
      html: `<div class="col gap-8">
        <div style="font:700 30px/38px var(--font-display)">Display sm · scan numbers</div>
        <div style="font:600 20px/30px var(--font-display)">Title sm · section</div>
        <div style="font:400 16px/24px var(--font-sans)">Body lg · long reading</div>
        <div style="font:400 14px/20px var(--font-sans)">Body md · rows and cards</div>
        <div style="font:400 13px/18px var(--font-sans);color:var(--content-muted)">Muted supporting line</div>
        <div style="font:500 12px/17px var(--font-sans);color:var(--content-subtle)">Label / metadata</div>
      </div>`,
    },
  ],
  label: [
    {
      title: 'Field labels',
      html: `<div class="demo-stack" style="max-width:320px">
        <span class="sk-field__label">Email<span class="req">*</span></span>
        <span class="sk-field__label">Company <i data-icon="info-circle" data-size="16"></i></span>
        <span class="sk-field__label" style="color:var(--content-disabled)">Disabled label</span>
      </div>`,
    },
  ],
  'hint-text': [
    {
      title: 'Standard · error',
      html: `<div class="demo-stack" style="max-width:320px">
        <span class="sk-field__hint">We’ll never share your email</span>
        <label class="sk-field is-error"><span class="sk-field__hint">Enter a full email address</span></label>
      </div>`,
    },
  ],
  divider: [
    {
      title: 'Line · text',
      html: `<div class="demo-stack" style="max-width:320px;width:100%">
        <hr class="sk-divider" />
        <div class="sk-divider sk-divider--text">or</div>
      </div>`,
    },
  ],
  badge: [
    {
      title: 'Dot · number · on actions',
      html: `<div class="row gap-16 wrap" style="align-items:center">
        <span class="sk-badge sk-badge--dot"></span>
        <span class="sk-badge">3</span>
        <span class="sk-badge">12</span>
        <button class="sk-action" aria-label="Notifications"><i data-icon="bell-01"></i><span class="sk-badge">3</span></button>
      </div>`,
    },
  ],
  tag: [
    {
      title: 'Variants · intents · filters',
      html: `<div class="demo-stack">
        <div class="row wrap gap-8">
          <span class="sk-tag">Filled</span>
          <span class="sk-tag sk-tag--solid">Solid</span>
          <span class="sk-tag sk-tag--outlined" data-intent="neutral">Outlined</span>
          <span class="sk-tag sk-tag--rounded" data-intent="success">Rounded</span>
        </div>
        <div class="row wrap gap-8">
          <span class="sk-tag" data-intent="success"><i data-icon="check-circle"></i>Paid</span>
          <span class="sk-tag" data-intent="warning">Due soon</span>
          <span class="sk-tag" data-intent="danger"><i data-icon="alert-circle"></i>Overdue</span>
          <span class="sk-tag" data-intent="info">Draft</span>
        </div>
        <div class="row wrap gap-8">
          <button class="sk-tag sk-tag--lg sk-tag--solid sk-tag--rounded" data-intent="neutral" aria-pressed="true">Unread</button>
          <button class="sk-tag sk-tag--lg sk-tag--outlined sk-tag--rounded" data-intent="neutral" aria-pressed="false">Mine</button>
        </div>
      </div>`,
    },
  ],
  avatar: [
    {
      title: 'Sizes · status · group',
      html: `<div class="demo-stack">
        <div class="row gap-8 wrap">
          <span class="sk-avatar sk-avatar--xs">AB</span>
          <span class="sk-avatar sk-avatar--sm">AB</span>
          <span class="sk-avatar">AB</span>
          <span class="sk-avatar sk-avatar--lg">AB<span class="sk-avatar__status"></span></span>
          <span class="sk-avatar sk-avatar--xl" data-hue="teal">MK</span>
          <span class="sk-avatar sk-avatar--lg sk-avatar--rounded"><i data-icon="building-02" data-size="20"></i></span>
        </div>
      </div>`,
    },
  ],
  checkbox: [
    {
      title: 'States',
      html: `<div class="row wrap gap-16">
        <label class="sk-check"><input type="checkbox" class="sk-checkbox" checked>Checked</label>
        <label class="sk-check"><input type="checkbox" class="sk-checkbox">Off</label>
        <label class="sk-check"><input type="checkbox" class="sk-checkbox" disabled>Disabled</label>
      </div>`,
    },
  ],
  radio: [
    {
      title: 'Group',
      html: `<div class="col gap-12">
        <label class="sk-check"><input type="radio" name="r-ex" class="sk-radio" checked>Option A</label>
        <label class="sk-check"><input type="radio" name="r-ex" class="sk-radio">Option B</label>
        <label class="sk-check"><input type="radio" name="r-ex" class="sk-radio">Option C</label>
      </div>`,
    },
  ],
  switch: [
    {
      title: 'On · off · intent',
      html: `<div class="row gap-16 wrap">
        <input type="checkbox" class="sk-switch" checked aria-label="On">
        <input type="checkbox" class="sk-switch" aria-label="Off">
        <input type="checkbox" class="sk-switch sk-switch--md" checked aria-label="Md">
        <input type="checkbox" class="sk-switch" data-intent="success" checked aria-label="Success">
      </div>`,
    },
  ],
  'progress-bar': [
    {
      title: 'Determinate',
      html: `<div class="demo-stack" style="width:280px"><div class="sk-progress"><span style="width:62%"></span></div><div class="sk-progress" data-intent="success"><span style="width:40%"></span></div></div>`,
    },
  ],
  'skeletal-loader': [
    {
      title: 'List placeholder',
      html: `<div class="demo-stack" style="max-width:320px">
        <div class="row gap-12"><div class="sk-skeleton sk-skeleton--circle" style="width:48px;height:48px"></div><div class="col gap-8 grow"><div class="sk-skeleton" style="height:14px;width:70%"></div><div class="sk-skeleton" style="height:12px;width:40%"></div></div></div>
        <div class="row gap-12"><div class="sk-skeleton sk-skeleton--circle" style="width:48px;height:48px"></div><div class="col gap-8 grow"><div class="sk-skeleton" style="height:14px;width:55%"></div><div class="sk-skeleton" style="height:12px;width:30%"></div></div></div>
      </div>`,
    },
  ],
  image: [
    {
      title: 'Placeholder frames',
      html: `<div class="row gap-12 wrap">
        <div style="width:64px;height:64px;border-radius:8px;background:var(--fill-muted);display:grid;place-items:center;color:var(--content-subtle)"><i data-icon="image-01" data-size="28"></i></div>
        <div style="width:96px;height:96px;border-radius:12px;background:var(--fill-muted);display:grid;place-items:center;color:var(--content-subtle)"><i data-icon="image-01" data-size="36"></i></div>
      </div>`,
    },
  ],
  illustration: [
    {
      title: 'Empty-state media',
      html: `<div class="sk-empty" style="max-width:280px;margin:0 auto">
        <span class="sk-ficon sk-ficon--md sk-ficon--circle"><i data-icon="box"></i></span>
        <div class="sk-empty__content"><div class="sk-empty__title">Nothing here yet</div><div class="sk-empty__desc">Illustrations ship in high_rise_ui assets.</div></div>
      </div>`,
    },
  ],
  'action-key': [
    {
      title: 'Dialer keys',
      html: `<div class="row gap-24" style="justify-content:center">
        <button class="sk-icon-btn sk-icon-btn--lg sk-icon-btn--round" aria-label="Call" style="width:76px;height:76px"><i data-icon="phone"></i></button>
        <button class="sk-icon-btn sk-icon-btn--lg sk-icon-btn--round sk-icon-btn--secondary" aria-label="Message" style="width:76px;height:76px"><i data-icon="message-circle-01"></i></button>
      </div>`,
    },
  ],
  button: [
    {
      title: 'Variants',
      html: `<div class="row wrap gap-8">
        <button class="sk-btn">Primary</button>
        <button class="sk-btn sk-btn--secondary">Secondary</button>
        <button class="sk-btn sk-btn--tertiary">Tertiary</button>
        <button class="sk-btn sk-btn--ghost">Ghost</button>
        <button class="sk-btn sk-btn--link">Link</button>
      </div>`,
    },
    {
      title: 'Sizes · intent · disabled · block',
      html: `<div class="demo-stack" style="max-width:360px">
        <div class="row wrap gap-8 start">
          <button class="sk-btn sk-btn--lg"><i data-icon="plus"></i>Large</button>
          <button class="sk-btn"><i data-icon="plus"></i>Medium</button>
          <button class="sk-btn sk-btn--sm">Small</button>
          <button class="sk-btn sk-btn--xs">X-small</button>
        </div>
        <div class="row wrap gap-8">
          <button class="sk-btn" data-intent="danger"><i data-icon="trash-01"></i>Delete</button>
          <button class="sk-btn sk-btn--secondary" data-intent="neutral">Cancel</button>
          <button class="sk-btn" disabled>Disabled</button>
        </div>
        <button class="sk-btn sk-btn--block">Save contact</button>
      </div>`,
    },
  ],
  'action-icon': [
    {
      title: 'Header actions · icon buttons',
      html: `<div class="demo-stack">
        <div class="row gap-8">
          <button class="sk-action" aria-label="Back"><i data-icon="arrow-left"></i></button>
          <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>
          <button class="sk-action" aria-label="More"><i data-icon="dots-horizontal"></i><span class="sk-badge">3</span></button>
        </div>
        <div class="row gap-8">
          <button class="sk-icon-btn sk-icon-btn--sm" aria-label="Add"><i data-icon="plus"></i></button>
          <button class="sk-icon-btn" aria-label="Add"><i data-icon="plus"></i></button>
          <button class="sk-icon-btn sk-icon-btn--lg sk-icon-btn--round" aria-label="Ask AI"><i data-icon="stars-02"></i></button>
          <button class="sk-icon-btn sk-icon-btn--secondary" aria-label="Edit"><i data-icon="edit-02"></i></button>
          <button class="sk-icon-btn sk-icon-btn--ghost sk-icon-btn--sm" aria-label="Refresh"><i data-icon="refresh-cw-01"></i></button>
        </div>
      </div>`,
    },
  ],
  'input-field': [
    {
      title: 'Default · focused · error · search',
      html: `<div class="demo-stack" style="max-width:360px">
        <label class="sk-field">
          <span class="sk-field__label">Full name<span class="req">*</span></span>
          <span class="sk-input"><input placeholder="Enter full name"></span>
          <span class="sk-field__hint">As it appears on the invoice</span>
        </label>
        <label class="sk-field">
          <span class="sk-field__label">Email</span>
          <span class="sk-input is-focused"><i data-icon="mail-01" data-size="20"></i><input value="ada@byron.co"></span>
        </label>
        <label class="sk-field is-error">
          <span class="sk-field__label">Phone</span>
          <span class="sk-input"><input value="+1 555"></span>
          <span class="sk-field__hint">Enter a full phone number</span>
        </label>
        <span class="sk-input sk-input--search"><i data-icon="search-lg" data-size="20"></i><input placeholder="Search contacts"></span>
      </div>`,
    },
  ],
  'input-stepper': [
    {
      title: 'Quantity',
      html: `<div class="row gap-12" style="align-items:center">
        <button class="sk-icon-btn sk-icon-btn--tertiary" aria-label="Decrease"><i data-icon="minus"></i></button>
        <strong style="font:600 18px/28px var(--font-sans);font-variant-numeric:tabular-nums;color:var(--accent-text);min-width:24px;text-align:center">2</strong>
        <button class="sk-icon-btn sk-icon-btn--tertiary" aria-label="Increase"><i data-icon="plus"></i></button>
      </div>`,
    },
  ],
  'otp-input': [
    {
      title: 'Verification code',
      html: `<div class="demo-stack">
        <span class="sk-field__label">Verification code</span>
        <div class="row gap-8">
          <span class="sk-input" style="width:44px;height:44px;justify-content:center;padding:0"><input value="4" style="text-align:center;width:100%;border:0;background:transparent;font:600 18px/24px var(--font-display)"></span>
          <span class="sk-input" style="width:44px;height:44px;justify-content:center;padding:0"><input value="8" style="text-align:center;width:100%;border:0;background:transparent;font:600 18px/24px var(--font-display)"></span>
          <span class="sk-input is-focused" style="width:44px;height:44px;justify-content:center;padding:0"><input style="text-align:center;width:100%;border:0;background:transparent"></span>
          <span style="align-self:center;font-weight:600;color:var(--content-muted)">-</span>
          <span class="sk-input" style="width:44px;height:44px;padding:0"></span>
          <span class="sk-input" style="width:44px;height:44px;padding:0"></span>
          <span class="sk-input" style="width:44px;height:44px;padding:0"></span>
        </div>
        <span class="sk-field__hint">Sent to +1 •••• 4417</span>
      </div>`,
    },
  ],
  select: [
    {
      title: 'Opens a picker sheet',
      html: `<div class="sk-field" style="max-width:320px">
        <span class="sk-field__label">City</span>
        <button class="sk-input sk-input--select" type="button"><span class="value placeholder">Choose city</span><i data-icon="chevron-down" data-size="20"></i></button>
      </div>`,
    },
  ],
  picker: [
    {
      title: 'Inside a sheet',
      html: `<div class="sk-sheet sk-sheet--static" style="width:361px;margin:0 auto">
        <div class="sk-sheet__grabber"></div>
        <div class="sk-sheet__header">
          <button class="sk-sheet__hbtn" aria-label="Close"><i data-icon="x-close"></i></button>
          <div class="sk-sheet__title-block"><div class="sk-sheet__title">Choose city</div></div>
          <button class="sk-sheet__hbtn sk-sheet__hbtn--placeholder"></button>
        </div>
        <div class="sk-sheet__body">
          <span class="sk-input sk-input--search" style="margin-bottom:12px"><i data-icon="search-lg" data-size="20"></i><input placeholder="Search"></span>
          <label class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">London</span><span class="sk-list-item__subtitle">UK</span></span><span class="sk-list-item__trailing"><input type="radio" name="p" class="sk-radio" checked></span></label>
          <label class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">New York</span><span class="sk-list-item__subtitle">USA</span></span><span class="sk-list-item__trailing"><input type="radio" name="p" class="sk-radio"></span></label>
        </div>
      </div>`,
    },
  ],
  'content-switcher': [
    {
      title: 'Always size md',
      html: `<div class="demo-stack" style="max-width:360px">
        <div class="sk-switcher" role="tablist">
          <button class="sk-switcher__item" aria-selected="true">Day</button>
          <button class="sk-switcher__item" aria-selected="false">Week</button>
          <button class="sk-switcher__item" aria-selected="false">Month</button>
        </div>
        <div class="sk-switcher sk-switcher--block" role="tablist">
          <button class="sk-switcher__item" aria-selected="true">All</button>
          <button class="sk-switcher__item" aria-selected="false">Leads</button>
          <button class="sk-switcher__item" aria-selected="false">Customers</button>
        </div>
      </div>`,
    },
  ],
  tabs: [
    {
      title: 'Line tabs',
      html: `<div class="sk-tabs" role="tablist">
        <button class="sk-tab" aria-selected="true">All <span class="sk-tag sk-tag--xs sk-tag--rounded">12</span></button>
        <button class="sk-tab" aria-selected="false">Open</button>
        <button class="sk-tab" aria-selected="false">Won</button>
        <button class="sk-tab" aria-selected="false">Lost</button>
      </div>`,
    },
  ],
  breadcrumb: [
    {
      title: 'Deep folder trail',
      html: `<nav class="row gap-4 wrap" style="font:400 14px/20px var(--font-sans)">
        <a href="#" style="color:var(--content-default)">Home</a>
        <i data-icon="chevron-right" data-size="18"></i>
        <a href="#" style="color:var(--content-default)">Contacts</a>
        <i data-icon="chevron-right" data-size="18"></i>
        <span style="font-weight:600;color:var(--accent-text)">Ada Byron</span>
      </nav>`,
    },
  ],
  'checkbox-group': [
    {
      title: 'Notify options',
      html: `<div class="demo-stack" style="max-width:320px">
        <span class="sk-field__label">Notify me about</span>
        <label class="sk-check"><input type="checkbox" class="sk-checkbox" checked>Email</label>
        <label class="sk-check"><input type="checkbox" class="sk-checkbox">SMS</label>
        <label class="sk-check"><input type="checkbox" class="sk-checkbox">Push</label>
        <span class="sk-field__hint">Pick at least one</span>
      </div>`,
    },
  ],
  'checkbox-card': [
    {
      title: 'Multi-select cards',
      html: `<div class="col gap-8" style="max-width:360px">
        <label class="sk-list-item" style="border:1px solid var(--accent-text);border-radius:8px;background:var(--surface-default)">
          <span class="sk-list-item__leading"><span class="sk-ficon sk-ficon--sm"><i data-icon="star-01"></i></span></span>
          <span class="sk-list-item__text"><span class="sk-list-item__title">Pro plan</span><span class="sk-list-item__subtitle">Unlimited contacts</span></span>
          <span class="sk-list-item__trailing"><input type="checkbox" class="sk-checkbox" checked></span>
        </label>
        <label class="sk-list-item" style="border:1px solid var(--outline-default);border-radius:8px;background:var(--surface-default)">
          <span class="sk-list-item__leading"><span class="sk-ficon sk-ficon--sm" data-intent="neutral"><i data-icon="cube-01"></i></span></span>
          <span class="sk-list-item__text"><span class="sk-list-item__title">Starter</span><span class="sk-list-item__subtitle">Up to 500 contacts</span></span>
          <span class="sk-list-item__trailing"><input type="checkbox" class="sk-checkbox"></span>
        </label>
      </div>`,
    },
  ],
  'radio-group': [
    {
      title: 'Plan choice',
      html: `<div class="demo-stack" style="max-width:280px">
        <span class="sk-field__label">Billing</span>
        <label class="sk-check"><input type="radio" name="bill" class="sk-radio" checked>Monthly</label>
        <label class="sk-check"><input type="radio" name="bill" class="sk-radio">Yearly · save 20%</label>
      </div>`,
    },
  ],
  'radio-card': [
    {
      title: 'Single-choice cards',
      html: `<div class="col gap-8" style="max-width:360px">
        <label class="sk-list-item" style="border:1px solid var(--accent-text);border-radius:8px;background:var(--surface-default)">
          <span class="sk-list-item__text"><span class="sk-list-item__title">Monthly</span><span class="sk-list-item__subtitle">$29 / month</span></span>
          <span class="sk-list-item__trailing"><input type="radio" name="rc" class="sk-radio" checked></span>
        </label>
        <label class="sk-list-item" style="border:1px solid var(--outline-default);border-radius:8px;background:var(--surface-default)">
          <span class="sk-list-item__text"><span class="sk-list-item__title">Yearly</span><span class="sk-list-item__subtitle">$290 / year</span></span>
          <span class="sk-list-item__trailing"><input type="radio" name="rc" class="sk-radio"></span>
        </label>
      </div>`,
    },
  ],
  'switch-group': [
    {
      title: 'Settings rows',
      html: `<div class="sk-list-section" style="max-width:360px">
        <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Push</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-switch" checked></span></div>
        <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Email</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-switch"></span></div>
        <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">SMS</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-switch" checked></span></div>
      </div>`,
    },
  ],
  'tag-group': [
    {
      title: 'Wrapping filters + overflow',
      html: `<div class="row wrap gap-8">
        <span class="sk-tag sk-tag--outlined sk-tag--rounded" data-intent="neutral">Unread</span>
        <span class="sk-tag sk-tag--solid sk-tag--rounded" data-intent="neutral">Mine</span>
        <span class="sk-tag sk-tag--outlined sk-tag--rounded" data-intent="neutral">Open</span>
        <span class="sk-tag sk-tag--outlined sk-tag--rounded" data-intent="neutral">Starred</span>
        <span class="sk-tag" data-intent="neutral">+3</span>
      </div>`,
    },
  ],
  'list-item': [
    {
      title: 'Contact rows',
      html: `<div class="sk-list-section" style="max-width:360px">
        <a class="sk-list-item sk-list-item--lg" href="#">
          <span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">AB</span></span>
          <span class="sk-list-item__text"><span class="sk-list-item__title">Ada Byron</span><span class="sk-list-item__subtitle">Lead · 2h ago</span></span>
          <span class="sk-list-item__trailing"><span class="sk-tag sk-tag--sm" data-intent="success">Hot</span><i data-icon="chevron-right"></i></span>
        </a>
        <a class="sk-list-item" href="#">
          <span class="sk-list-item__leading"><span class="sk-ficon"><i data-icon="bell-01"></i></span></span>
          <span class="sk-list-item__text"><span class="sk-list-item__title">Push notifications</span></span>
          <span class="sk-list-item__trailing"><input type="checkbox" class="sk-switch" checked></span>
        </a>
      </div>`,
    },
  ],
  'list-section': [
    {
      title: 'Grouped · Segmented',
      html: `<div class="demo-stack" style="max-width:360px">
        <div class="sk-list-section">
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Wi-Fi</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-switch" checked></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Language</span></span><span class="sk-list-item__trailing"><span class="sk-list-item__value">English</span><i data-icon="chevron-right"></i></span></a>
        </div>
        <div class="sk-list-section sk-list-section--segmented">
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Profile</span><span class="sk-list-item__subtitle">Name, photo, role</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
          <a class="sk-list-item" href="#"><span class="sk-list-item__text"><span class="sk-list-item__title">Security</span><span class="sk-list-item__subtitle">Password, 2FA</span></span><span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span></a>
        </div>
      </div>`,
    },
  ],
  'slidable-list-item': [
    {
      title: 'Reveal actions',
      html: `<div class="row" style="max-width:360px;border-radius:8px;overflow:hidden;background:var(--danger-subtle)">
        <a class="sk-list-item" href="#" style="flex:1;background:var(--surface-default)"><span class="sk-list-item__text"><span class="sk-list-item__title">Conversation</span><span class="sk-list-item__subtitle">Swipe reveals actions</span></span></a>
        <button class="sk-btn sk-btn--tertiary" data-intent="accent" aria-label="Edit" style="border-radius:0"><i data-icon="edit-02"></i></button>
        <button class="sk-btn sk-btn--tertiary" data-intent="danger" aria-label="Delete" style="border-radius:0"><i data-icon="trash-01"></i></button>
      </div>`,
    },
  ],
  accordion: [
    {
      title: 'Expandable sections',
      html: `<div class="sk-list-section" style="max-width:360px">
        <button class="sk-list-item" type="button" style="width:100%">
          <span class="sk-list-item__leading"><span class="sk-ficon"><i data-icon="credit-card-01"></i></span></span>
          <span class="sk-list-item__text"><span class="sk-list-item__title">Billing</span><span class="sk-list-item__subtitle">Plan, invoices</span></span>
          <span class="sk-list-item__trailing"><i data-icon="chevron-up"></i></span>
        </button>
        <div style="padding:0 16px 16px;color:var(--content-muted);font:400 14px/20px var(--font-sans)">Manage your plan and download invoices from the last 12 months.</div>
      </div>`,
    },
  ],
  card: [
    {
      title: 'Content card · stat cards',
      html: `<div class="demo-stack" style="max-width:380px">
        <div class="sk-card"><div class="sk-card__title">Card title</div><div class="sk-card__body">Cards group related content on a surface over the canvas.</div></div>
        <div class="sk-grid-2">
          <div class="sk-stat"><span class="row between"><span class="sk-stat__label">Revenue</span><span class="sk-ficon sk-ficon--sm" data-intent="success"><i data-icon="currency-dollar"></i></span></span><span class="sk-stat__value">$12.4k</span><span class="sk-stat__delta">+8% vs last week</span></div>
          <div class="sk-stat"><span class="row between"><span class="sk-stat__label">New leads</span><span class="sk-ficon sk-ficon--sm"><i data-icon="users-plus"></i></span></span><span class="sk-stat__value">38</span><span class="sk-stat__delta">+5 today</span></div>
        </div>
      </div>`,
    },
  ],
  alert: [
    {
      title: 'Standard · inline · intents',
      html: `<div class="demo-stack" style="max-width:400px">
        <div class="sk-alert" data-intent="danger">
          <i data-icon="alert-circle"></i>
          <div class="sk-alert__content">
            <div class="sk-alert__heading">Payment failed</div>
            <div class="sk-alert__desc">Update your card to keep your plan active.</div>
            <div class="sk-alert__actions"><button class="sk-btn sk-btn--link">Dismiss</button><button class="sk-btn sk-btn--link">Update card</button></div>
          </div>
          <i data-icon="x-close" data-size="20" class="sk-alert__close"></i>
        </div>
        <div class="sk-alert sk-alert--inline" data-intent="info"><i data-icon="info-circle"></i><div class="sk-alert__content"><div class="sk-alert__heading">Syncing contacts</div><div class="sk-alert__desc">This can take a few minutes.</div></div></div>
        <div class="sk-alert sk-alert--inline" data-intent="success"><i data-icon="check-circle"></i><div class="sk-alert__content"><div class="sk-alert__heading">All set</div><div class="sk-alert__desc">Your changes were saved.</div></div></div>
        <div class="sk-alert sk-alert--inline" data-intent="warning"><i data-icon="alert-triangle"></i><div class="sk-alert__content"><div class="sk-alert__heading">Card expires soon</div><div class="sk-alert__desc">Update billing to avoid interruption.</div></div></div>
      </div>`,
    },
  ],
  toast: [
    {
      title: 'Success · error · warning · info',
      html: `<div class="demo-stack" style="max-width:400px">
        <div class="sk-snackbar" data-intent="success"><i data-icon="check-circle"></i><div class="sk-snackbar__text"><div class="sk-snackbar__title">Changes saved</div></div></div>
        <div class="sk-snackbar" data-intent="danger"><i data-icon="alert-circle"></i><div class="sk-snackbar__text"><div class="sk-snackbar__title">Couldn’t sync</div></div></div>
        <div class="sk-snackbar" data-intent="warning"><i data-icon="alert-triangle"></i><div class="sk-snackbar__text"><div class="sk-snackbar__title">Low storage</div></div></div>
        <div class="sk-snackbar" data-intent="info"><i data-icon="info-circle"></i><div class="sk-snackbar__text"><div class="sk-snackbar__title">Update available</div></div></div>
      </div>`,
    },
  ],
  snackbar: [
    {
      title: 'With Undo · with description',
      html: `<div class="demo-stack" style="max-width:400px">
        <div class="sk-snackbar" data-intent="success"><i data-icon="check-circle"></i><div class="sk-snackbar__text"><div class="sk-snackbar__title">Contact saved</div></div><button class="sk-snackbar__link">Undo</button><i data-icon="x-close" data-size="16" class="sk-snackbar__close"></i></div>
        <div class="sk-snackbar sk-snackbar--desc" data-intent="danger"><i data-icon="alert-circle"></i><div class="sk-snackbar__text"><div class="sk-snackbar__title">Couldn’t send message</div><div class="sk-snackbar__desc">Check your connection and try again.</div></div><button class="sk-snackbar__link">Retry</button></div>
      </div>`,
    },
  ],
  tooltip: [
    {
      title: 'Inverse bubble',
      html: `<div class="row gap-12" style="align-items:center">
        <button class="sk-action" aria-label="Info"><i data-icon="info-circle"></i></button>
        <span class="sk-tooltip">Visible to your team only</span>
      </div>`,
    },
  ],
  'context-menu': [
    {
      title: 'Item actions',
      html: `<div class="sk-menu" style="width:220px">
        <button class="sk-menu__item"><i data-icon="edit-02"></i>Edit</button>
        <button class="sk-menu__item"><i data-icon="copy-01"></i>Duplicate</button>
        <button class="sk-menu__item"><i data-icon="share-07"></i>Share</button>
        <div class="sk-menu__sep"></div>
        <button class="sk-menu__item sk-menu__item--danger"><i data-icon="trash-01"></i>Delete</button>
      </div>`,
    },
  ],
  'empty-state': [
    {
      title: 'First use',
      html: `<div class="sk-empty" style="max-width:320px;margin:0 auto">
        <span class="sk-ficon sk-ficon--md sk-ficon--circle"><i data-icon="users-01"></i></span>
        <div class="sk-empty__content"><div class="sk-empty__title">No contacts yet</div><div class="sk-empty__desc">Import a CSV or add your first contact.</div></div>
        <div class="sk-empty__actions"><button class="sk-btn sk-btn--secondary sk-btn--sm">Import CSV</button><button class="sk-btn sk-btn--sm">Add contact</button></div>
      </div>`,
    },
  ],
  'mobile-header': [
    {
      title: 'Size sm (guide default)',
      html: `<header class="sk-header" style="max-width:393px;background:var(--surface-canvas);border-radius:12px">
        <div class="sk-header__leading"><button class="sk-action" aria-label="Back"><i data-icon="arrow-left"></i></button></div>
        <div class="sk-header__title"><h1>Contacts (1,204)</h1><p>All contacts</p></div>
        <div class="sk-header__actions">
          <button class="sk-action" aria-label="Add"><i data-icon="plus"></i></button>
          <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>
        </div>
      </header>`,
    },
  ],
  'bottom-navigation-bar': [
    {
      title: 'Island (new work)',
      html: `<nav class="sk-island-nav" style="position:relative;max-width:360px;margin:24px auto 0">
        <div class="sk-island-nav__bar">
          <button class="sk-island-nav__item"><i data-icon="home-line"></i><span>Home</span></button>
          <button class="sk-island-nav__item" aria-current="page"><i data-icon="users-01"></i><span>Contacts</span></button>
          <button class="sk-island-nav__item"><i data-icon="calendar"></i><span>Calendar</span></button>
          <button class="sk-island-nav__item"><i data-icon="dots-grid"></i><span>More</span></button>
        </div>
        <button class="sk-island-nav__action sk-island-nav__action--accent" aria-label="Ask AI"><i data-icon="stars-02"></i></button>
      </nav>`,
    },
    {
      title: 'Flat (legacy)',
      html: `<nav class="sk-bottom-nav" style="border-radius:12px;max-width:360px">
        <button class="sk-bottom-nav__item" aria-current="page"><span class="sk-bottom-nav__plate"><i data-icon="home-line"></i></span><span>Home</span></button>
        <button class="sk-bottom-nav__item"><span class="sk-bottom-nav__plate"><i data-icon="message-chat-circle"></i></span><span>Chats</span></button>
        <button class="sk-bottom-nav__item"><span class="sk-bottom-nav__plate"><i data-icon="calendar"></i></span><span>Calendar</span></button>
        <button class="sk-bottom-nav__item"><span class="sk-bottom-nav__plate"><i data-icon="dots-grid"></i></span><span>Apps</span></button>
      </nav>`,
    },
  ],
  'modal-bottom-sheet': [
    {
      title: 'BottomSheetv2 preview',
      html: `<div class="sk-sheet sk-sheet--static" style="width:361px;margin:0 auto">
        <div class="sk-sheet__grabber"></div>
        <div class="sk-sheet__header">
          <button class="sk-sheet__hbtn" aria-label="Close"><i data-icon="x-close"></i></button>
          <div class="sk-sheet__title-block"><div class="sk-sheet__title">Assign to</div><div class="sk-sheet__subtitle">12 team members</div></div>
          <button class="sk-sheet__hbtn sk-sheet__hbtn--placeholder"></button>
        </div>
        <div class="sk-sheet__body">
          <label class="sk-list-item"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">MK</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Maya Kim</span><span class="sk-list-item__subtitle">Sales</span></span><span class="sk-list-item__trailing"><input type="radio" name="sheet" class="sk-radio" checked></span></label>
          <label class="sk-list-item"><span class="sk-list-item__leading"><span class="sk-avatar sk-avatar--lg">JO</span></span><span class="sk-list-item__text"><span class="sk-list-item__title">Jon Ortiz</span><span class="sk-list-item__subtitle">Support</span></span><span class="sk-list-item__trailing"><input type="radio" name="sheet" class="sk-radio"></span></label>
        </div>
        <div class="sk-sheet__footer"><button class="sk-btn sk-btn--block">Assign</button></div>
      </div>`,
    },
  ],
  dialog: [
    {
      title: 'Two actions · destructive',
      html: `<div class="sk-dialog" data-intent="danger" style="max-width:311px;margin:0 auto">
        <div class="sk-dialog__content">
          <div class="sk-dialog__title">Delete Ada Byron?</div>
          <div class="sk-dialog__desc">Her 24 conversations and notes will be deleted too. This can’t be undone.</div>
        </div>
        <div class="sk-dialog__actions">
          <button class="sk-btn sk-btn--secondary" data-intent="neutral">Cancel</button>
          <button class="sk-btn">Delete</button>
        </div>
      </div>`,
    },
    {
      title: 'Stacked actions',
      html: `<div class="sk-dialog" style="max-width:311px;margin:0 auto">
        <div class="sk-dialog__content">
          <div class="sk-dialog__title">Discard changes?</div>
          <div class="sk-dialog__desc">You have unsaved edits on this contact.</div>
        </div>
        <div class="sk-dialog__actions sk-dialog__actions--stacked">
          <button class="sk-btn">Keep editing</button>
          <button class="sk-btn sk-btn--secondary" data-intent="neutral">Discard</button>
        </div>
      </div>`,
    },
  ],
  'action-group': [
    {
      title: 'Header trailing actions',
      html: `<div class="row gap-8">
        <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>
        <button class="sk-action" aria-label="Notifications"><i data-icon="bell-01"></i><span class="sk-badge">3</span></button>
        <button class="sk-btn sk-btn--link sk-btn--sm">Save</button>
      </div>`,
    },
  ],
  'avatar-group': [
    {
      title: 'Overlapping stack',
      html: `<div class="row" style="padding-left:8px">
        <span class="sk-avatar sk-avatar--sm" style="margin-left:-8px;box-shadow:0 0 0 2px var(--surface-canvas)">AB</span>
        <span class="sk-avatar sk-avatar--sm" style="margin-left:-8px;box-shadow:0 0 0 2px var(--surface-canvas)" data-hue="violet">GH</span>
        <span class="sk-avatar sk-avatar--sm" style="margin-left:-8px;box-shadow:0 0 0 2px var(--surface-canvas)" data-hue="teal">AT</span>
        <span class="sk-avatar sk-avatar--sm" style="margin-left:-8px;box-shadow:0 0 0 2px var(--surface-canvas)" data-hue="orange">JC</span>
      </div>`,
    },
  ],
  draggable: [
    {
      title: 'Reorderable chip',
      html: `<div class="row gap-8" style="padding:6px;background:var(--accent-subtle);border-radius:10px;max-width:300px;align-items:center">
        <i data-icon="dots-grid" data-size="20"></i>
        <div style="flex:1;background:var(--surface-default);border-radius:4px;padding:8px 10px">
          <div style="font:600 14px/20px var(--font-sans)">Qualified</div>
          <div style="font:400 12px/17px var(--font-sans);color:var(--content-muted)">12 deals</div>
        </div>
        <button class="sk-action" aria-label="Remove"><i data-icon="x-close" data-size="16"></i></button>
      </div>`,
    },
  ],
  'date-range-picker': [
    {
      title: 'Field trigger',
      html: `<button class="sk-input sk-input--select" type="button" style="max-width:280px">
        <i data-icon="calendar" data-size="20"></i>
        <span class="value">Mar 12 – Mar 18</span>
        <i data-icon="chevron-down" data-size="20"></i>
      </button>`,
    },
  ],
  'time-picker': [
    {
      title: 'Wheel preview',
      html: `<div class="sk-card" style="max-width:280px;text-align:center">
        <div class="row gap-16" style="justify-content:center;font-variant-numeric:tabular-nums;align-items:center">
          <span style="color:var(--content-subtle)">08</span>
          <strong style="color:var(--accent-text);font-size:18px">09</strong>
          <span style="color:var(--content-subtle)">10</span>
          <span style="color:var(--content-muted)">:</span>
          <strong style="color:var(--accent-text);font-size:18px">30</strong>
          <strong style="color:var(--accent-text)">AM</strong>
        </div>
      </div>`,
    },
  ],
}

export function getComponentExamples(slug: string, fallbackPreview?: string): ExampleBlock[] {
  const rich = componentExamples[slug]
  if (rich?.length) return rich
  if (fallbackPreview) return [{ title: 'Preview', html: fallbackPreview }]
  return []
}
