export type ComponentCategory = 'atoms' | 'controls' | 'composites' | 'pickers'

export type ComponentDoc = {
  slug: string
  name: string
  category: ComponentCategory
  figmaPageId: string
  description: string
  code: string
  props?: { name: string; values: string; notes?: string }[]
  preview: string
}

export const components: ComponentDoc[] = [
  {
    slug: 'icon',
    name: 'Icon',
    category: 'atoms',
    figmaPageId: '7:7',
    description:
      'Icons come from the HighRise → Icons library (Untitled UI, same set as flutter_untitled_ui_icons). Swap the glyph with the Icon property. Standard icons paint neutral/text; disabled paints content/disabled. Featured icons sit on the role’s subtle tint (accent by default) — rebind {role}/subtle + {role}/text to change intent.',
    code: 'Icon(icon: HRUIcons.user01, size: ComponentSize.md, variant: IconVariant.standard, semanticColor: SemanticColor.neutral)',
    props: [
      { name: 'Size', values: '4xs → 4xl (10–40px)' },
      { name: 'State', values: 'Default, Disabled' },
      { name: 'Featured Shape', values: 'Square, Circle, Circle outline' },
    ],
    preview: `
      <div class="demo-row">
        <i data-icon="user-01" data-size="16"></i>
        <i data-icon="user-01" data-size="20"></i>
        <i data-icon="user-01" data-size="24"></i>
        <i data-icon="user-01" data-size="32"></i>
        <span class="sk-featured" data-intent="accent"><i data-icon="user-01" data-size="20"></i></span>
        <span class="sk-featured" data-intent="success"><i data-icon="check-circle" data-size="20"></i></span>
        <span class="sk-featured" data-intent="danger"><i data-icon="alert-circle" data-size="20"></i></span>
      </div>`,
  },
  {
    slug: 'text',
    name: 'Text',
    category: 'atoms',
    figmaPageId: '7:8',
    description:
      'HRText = a text style (size × weight) + a tone. Pick the size and weight with the text style on the instance; pick the color with Tone. Intent tone paints {role}/text — set the Intent mode for semanticColor. On fill pairs with a solid intent fill.',
    code: "HRText('Hello', size: TextSize.lg, weight: TextWeight.med, tone: HRUTextTone.muted)",
    props: [
      { name: 'Sizes', values: 'displayLg 48/60 → xs 11/16' },
      { name: 'Weights', values: 'Regular, Medium, Semibold, Bold' },
      { name: 'Tone', values: 'default, muted, subtle, disabled, intent, on-fill' },
    ],
    preview: `
      <div class="demo-stack">
        <p class="sk-type-display-sm">Display sm · 30/38</p>
        <p class="sk-type-title-sm">Title sm · 20/30</p>
        <p class="sk-type-body-lg">Body lg · 16/24 for long reading</p>
        <p class="sk-type-body-md">Body md · 14/20 for rows and cards</p>
        <p class="sk-type-label-md" style="color:var(--content-muted)">Label md · supporting</p>
      </div>`,
  },
  {
    slug: 'label',
    name: 'Label',
    category: 'atoms',
    figmaPageId: '7:9',
    description:
      'Form field label. Medium weight in content/default; disabled drops to Regular in content/disabled. Mandatory appends a danger “ *”; Info adds a neutral info-circle (tooltip trigger) 4px after the text.',
    code: "Label(label: 'Email', size: LabelSize.md, mandatory: true, labelInfoText: 'Used for receipts', disabled: false)",
    preview: `<label class="sk-field"><span class="sk-field__label">Email<span class="req">*</span></span></label>`,
  },
  {
    slug: 'hint-text',
    name: 'Hint Text',
    category: 'atoms',
    figmaPageId: '7:10',
    description:
      'Helper line under a field. Regular weight. Standard paints content/muted, Error paints danger/text, Disabled paints content/disabled.',
    code: "HintText(text: 'We’ll never share your email', size: HintTextSize.md, variant: HintTextVariant.standard)",
    preview: `<span class="sk-field__hint">We’ll never share your email</span>`,
  },
  {
    slug: 'divider',
    name: 'Divider',
    category: 'atoms',
    figmaPageId: '7:11',
    description:
      '1px rule in outline/default. Text variants place Text sm/Medium (content/muted) on the line with 4px spacing; Left/Right use a 16px short segment on the near side.',
    code: "Divider(variant: DividerTextVariant(text: 'OR', textAlign: DividerTextAlign.center), hasTopMargin: true)",
    preview: `<hr class="sk-divider" /><div class="sk-divider sk-divider--text"><span>OR</span></div>`,
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'atoms',
    figmaPageId: '7:12',
    description:
      'Notification indicator. Three shapes: Dot (12px, no number), Number (compact pill) and Circle (20px count that grows into a pill for 2+ digits). Two colours: Danger for errors and alerts; Primary for unread counts.',
    code: 'Badge(number: 3)   ·   Badge() // dot',
    preview: `
      <div class="demo-row">
        <span class="sk-badge sk-badge--dot"></span>
        <span class="sk-badge">3</span>
        <span class="sk-badge">12</span>
        <span class="sk-badge" data-intent="accent">9</span>
      </div>`,
  },
  {
    slug: 'tag',
    name: 'Tag',
    category: 'atoms',
    figmaPageId: '7:13',
    description:
      'Compact label/filter chip. Filled = soft emphasis (intent subtle + intent text); Solid = solid emphasis (intent fill + on-fill); Outlined = outline emphasis. Slots: [checkbox] [avatar] [icon] text [count] [dropdown] [×].',
    code: "Tag(text: 'Lead', semanticColor: SemanticColor.primary, variant: TagVariant.filled, size: TagSize.md, isRounded: false, count: TagCount(3))",
    preview: `
      <div class="demo-row wrap">
        <span class="sk-tag">Lead</span>
        <span class="sk-tag sk-tag--solid">Paid</span>
        <span class="sk-tag sk-tag--outlined sk-tag--rounded" data-intent="neutral">Unread</span>
        <span class="sk-tag" data-intent="success">Active</span>
        <span class="sk-tag" data-intent="danger">Overdue</span>
      </div>`,
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'atoms',
    figmaPageId: '7:14',
    description:
      'Person or entity thumbnail: initials, icon or image on a plate with a 1px outline/default edge. Circle by default; Rounded uses the size’s corner radius. Status dot only shows from xs up.',
    code: "Avatar(child: AvatarChildText('Ada Byron'), size: AvatarSize.md, isCircular: true, bottomIndicator: AvatarOnlineBottomIndicator(isOnline: true))",
    preview: `
      <div class="demo-row">
        <span class="sk-avatar sk-avatar--sm">AB</span>
        <span class="sk-avatar">JD</span>
        <span class="sk-avatar sk-avatar--lg">SK</span>
        <span class="sk-avatar sk-avatar--online">ON</span>
      </div>`,
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'atoms',
    figmaPageId: '7:15',
    description:
      'Off: surface with a 1px outline/indicator edge. On / Indeterminate: intent fill with an on-fill check or dash. Error swaps the edge to danger/border. Optional label in content/default.',
    code: "Checkbox(value: true, indeterminate: false, size: CheckboxSize.lg, variant: CheckboxVariant.square, label: 'Remember me', hasError: false, onChanged: …)",
    preview: `
      <div class="demo-stack">
        <label class="sk-check"><input type="checkbox" class="sk-checkbox" checked>Remember me</label>
        <label class="sk-check"><input type="checkbox" class="sk-checkbox">Unchecked</label>
      </div>`,
  },
  {
    slug: 'radio',
    name: 'Radio',
    category: 'atoms',
    figmaPageId: '7:16',
    description:
      'Same paint table as Checkbox. Off: surface with outline/indicator edge. On: intent fill with an intent/on-fill dot (40% of the control). Error: danger/border edge.',
    code: "Radio<String>(value: 'a', groupValue: selected, size: RadioSize.lg, label: 'Option A', hasError: false, onChanged: …)",
    preview: `
      <div class="demo-stack">
        <label class="sk-check"><input type="radio" name="demo-r" class="sk-radio" checked>Option A</label>
        <label class="sk-check"><input type="radio" name="demo-r" class="sk-radio">Option B</label>
      </div>`,
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'atoms',
    figmaPageId: '18:5058',
    description:
      'Track on = intent fill; off = control/track-off. Thumb = intent/switch-thumb with Elevation/Raised. Disabled: surface/disabled-plane track. Android uses a round thumb; iOS a wider track and pill thumb.',
    code: "Switch(value: true, size: SwitchSize.md, label: 'Notifications', thumbIcon: null, onChanged: …)",
    preview: `<div class="demo-row"><input type="checkbox" class="sk-switch" checked aria-label="On"><input type="checkbox" class="sk-switch" aria-label="Off"></div>`,
  },
  {
    slug: 'progress-bar',
    name: 'Progress Bar',
    category: 'atoms',
    figmaPageId: '7:18',
    description:
      '8px pill track in control/well with an intent fill. Value label “60%” in Text sm/Medium. Inline puts the label inside a 16px track. Indeterminate sweeps a track→fill→track gradient.',
    code: 'ProgressBar(value: 0.6, valuePlacement: ProgressBarValuePlacement.end, semanticColor: SemanticColor.primary)',
    preview: `<div class="sk-progress" style="width:240px"><span style="width:60%"></span></div>`,
  },
  {
    slug: 'skeletal-loader',
    name: 'Skeletal Loader',
    category: 'atoms',
    figmaPageId: '7:19',
    description:
      'Loading placeholder. Base control/well, 4px radius or circle; a content/subtle shimmer at 40% opacity sweeps across every 1s. Compose rows from Rectangle and Circle blocks.',
    code: 'SkeletalLoader(width: 160, height: 12)   ·   SkeletalLoader(isCircular: true, radius: 40)',
    preview: `
      <div class="demo-stack" style="width:240px">
        <div class="sk-skeleton" style="height:12px;width:100%"></div>
        <div class="sk-skeleton" style="height:12px;width:70%"></div>
        <div class="demo-row"><div class="sk-skeleton sk-skeleton--circle" style="width:40px;height:40px"></div><div class="sk-skeleton" style="height:12px;flex:1"></div></div>
      </div>`,
  },
  {
    slug: 'image',
    name: 'Image',
    category: 'atoms',
    figmaPageId: '7:20',
    description:
      'Square image frame on a control/well background. Sizes xxs 32 · xs 48 · sm 64 · md 96 · lg 128 with radius 4/4/8/12/16. Placeholder shows an image icon in content/subtle.',
    code: 'HRImage(source: NetworkImage(url), size: ImageSize.md, border: ImageBorder.sm, placeholderType: ImagePlaceholderType.icon)',
    preview: `<div class="sk-image sk-image--md"><i data-icon="image-01" data-size="36"></i></div>`,
  },
  {
    slug: 'illustration',
    name: 'Illustration',
    category: 'atoms',
    figmaPageId: '7:21',
    description:
      'Empty-state illustrations shipped in high_rise_ui (box, cloud, credit card, documents). Widths: 2xs 80 · xs 120 · sm 152 · md 172 · lg 220. IllustrationTheme recolors primary shades onto the semanticColor ramp at runtime.',
    code: 'Illustration(illustration: HRUIllustrations.emptyStateBox, size: IllustrationSize.sm, semanticColor: SemanticColor.primary)',
    preview: `<div class="sk-empty"><div class="sk-featured sk-featured--lg" data-intent="neutral"><i data-icon="box" data-size="24"></i></div></div>`,
  },
  {
    slug: 'action-key',
    name: 'Action Key',
    category: 'atoms',
    figmaPageId: '7:22',
    description:
      'Large circular key (dialer, quick actions): 76px circle, 32px icon, label 8px below in Text sm/Semibold content/muted. Solid uses intent fill + on-fill; Soft is the neutral treatment.',
    code: "ActionKey(icon: HRUIcons.phone, text: 'Call', semanticColor: SemanticColor.primary, onTap: …)",
    preview: `
      <div class="demo-row" style="gap:24px">
        <button class="sk-action-key"><i data-icon="phone"></i><span>Call</span></button>
        <button class="sk-action-key sk-action-key--soft" data-intent="neutral"><i data-icon="message-circle-01"></i><span>Text</span></button>
      </div>`,
  },
  {
    slug: 'button',
    name: 'Button',
    category: 'atoms',
    figmaPageId: '7:23',
    description:
      'Five variants on the core emphasis model — Primary = solid (intent fill, raised), Secondary = outline (1px intent border), Tertiary = soft (intent tint), Ghost = transparent, Link = plain text. Intent mode = semanticColor (Accent default; Danger for destructive). Heights: 3xs 24 · 2xs 28 · xs/sm 32 · md 48 · lg 56 · xl 48 · 2xl 60.',
    code: "Button(child: ButtonChildTextAndIcon(text: 'Save', leadingIcon: HRUIcons.plus), variant: ButtonVariant.primary, size: ButtonSize.md, semanticColor: SemanticColor.primary, onPressed: …)",
    props: [
      { name: 'Variant', values: 'Primary, Secondary, Tertiary, Ghost, Link' },
      { name: 'Size', values: '3xs, 2xs, xs, sm, md, lg, xl, 2xl' },
      { name: 'State', values: 'Default, Pressed, Disabled' },
      { name: 'Intent', values: 'Accent, Neutral, Success, Warning, Danger, Info' },
    ],
    preview: `
      <div class="demo-row wrap">
        <button class="sk-btn">Save</button>
        <button class="sk-btn sk-btn--secondary">Cancel</button>
        <button class="sk-btn sk-btn--tertiary">Add note</button>
        <button class="sk-btn sk-btn--ghost">Skip</button>
        <button class="sk-btn sk-btn--link">View all</button>
        <button class="sk-btn" data-intent="danger">Delete</button>
      </div>`,
  },
  {
    slug: 'action-icon',
    name: 'Action Icon',
    category: 'atoms',
    figmaPageId: '7:24',
    description:
      'Tappable icon with ghost emphasis: transparent at rest, intent/text glyph. The tap box equals the icon size with no padding by default; Mobile Header passes 8px padding → 24px glyph in a 40px box. Also covers Icon Button variants (Primary → Surface).',
    code: 'ActionIcon(icon: HRUIcons.plus, size: ComponentSize.md, semanticColor: SemanticColor.neutral, onTap: …)',
    preview: `
      <div class="demo-row">
        <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>
        <button class="sk-action" aria-label="More"><i data-icon="dots-horizontal"></i><span class="sk-badge">3</span></button>
        <button class="sk-icon-btn" aria-label="Add"><i data-icon="plus"></i></button>
        <button class="sk-icon-btn sk-icon-btn--ghost sk-icon-btn--sm" aria-label="Refresh"><i data-icon="refresh-cw-01"></i></button>
      </div>`,
  },
  {
    slug: 'input-field',
    name: 'Input Field',
    category: 'controls',
    figmaPageId: '7:26',
    description:
      'Label (4px) field (4px) hint. Field: field/fill with a 1px field/edge and Elevation/Field (light only). Focused: 3px intent/border. Error turns the field to the danger role. Same shell for email, password, date, time and text-area variants.',
    code: "InputField(label: 'Email', hintText: 'We’ll never share it', placeholder: 'you@company.com', size: InputFieldSize.md, prefix: InputFieldPrefix.icon(HRUIcons.mail01))",
    preview: `
      <label class="sk-field" style="max-width:320px">
        <span class="sk-field__label">Email<span class="req">*</span></span>
        <span class="sk-input"><i data-icon="mail-01" data-size="20"></i><input type="email" placeholder="name@company.com"></span>
        <span class="sk-field__hint">We’ll send the invoice here</span>
      </label>`,
  },
  {
    slug: 'input-stepper',
    name: 'Input Stepper',
    category: 'controls',
    figmaPageId: '7:27',
    description:
      'Minus / value / plus. Actions are Featured Icon · Circle · 2xl (48px); the value is Text 3xl/Semibold with tabular figures in intent/text.',
    code: 'InputStepper(value: 2, onIncrement: …, onDecrement: …, readOnly: false, semanticColor: SemanticColor.primary)',
    preview: `
      <div class="demo-row" style="align-items:center;gap:12px">
        <button class="sk-icon-btn sk-icon-btn--tertiary" aria-label="Decrease"><i data-icon="minus"></i></button>
        <strong style="font-size:18px;font-variant-numeric:tabular-nums;color:var(--accent-text)">2</strong>
        <button class="sk-icon-btn sk-icon-btn--tertiary" aria-label="Increase"><i data-icon="plus"></i></button>
      </div>`,
  },
  {
    slug: 'otp-input',
    name: 'OTP Input',
    category: 'controls',
    figmaPageId: '7:28',
    description:
      'One square cell per digit on field/fill with a 1px field/edge. Focused cell: intent/border. Error: danger/border-control. Optional separator after N cells.',
    code: "OtpInput(digitCount: 6, separatorAfter: 3, size: OtpInputSize.md, label: 'Verification code', onCompleted: …)",
    preview: `
      <div class="row gap-8" style="align-items:center">
        <span class="sk-input" style="width:40px;height:40px;justify-content:center;padding:0"><span style="font:600 16px/20px var(--font-display)">4</span></span>
        <span class="sk-input" style="width:40px;height:40px;justify-content:center;padding:0"><span style="font:600 16px/20px var(--font-display)">8</span></span>
        <span class="sk-input is-focused" style="width:40px;height:40px;justify-content:center;padding:0"></span>
        <span style="color:var(--content-muted);font-weight:600">-</span>
        <span class="sk-input" style="width:40px;height:40px;padding:0"></span>
        <span class="sk-input" style="width:40px;height:40px;padding:0"></span>
      </div>`,
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'controls',
    figmaPageId: '7:29',
    description:
      'A read-only Input Field shell with a trailing chevron-down that opens a Picker. The value is plain text or a wrap of Tags with a +N overflow.',
    code: "Select(label: 'Cities', placeholder: 'Choose cities', selectValue: SelectValueTags(tags: [...], maxVisibleTags: 3), onTap: () => openPicker())",
    preview: `
      <div class="sk-field" style="max-width:320px">
        <span class="sk-field__label">City</span>
        <button class="sk-input sk-input--select" type="button"><span class="value placeholder">Choose city</span><i data-icon="chevron-down" data-size="20"></i></button>
      </div>`,
  },
  {
    slug: 'picker',
    name: 'Picker',
    category: 'controls',
    figmaPageId: '7:30',
    description:
      'Selection list, usually inside a Modal Bottom Sheet and opened from a Select. Optional search then Radio Cards (single), Checkbox Cards (multi), or plain title rows.',
    code: "Picker<String>(items: [PickerItemRadioCard(value: 'lon', label: 'London')…], searchConfig: PickerSearchConfig(onSearch: …))",
    preview: `
      <div class="demo-stack" style="max-width:320px">
        <span class="sk-input sk-input--search"><i data-icon="search-lg" data-size="20"></i><input placeholder="Search cities"></span>
        <label class="sk-check"><input type="radio" name="pick" class="sk-radio" checked>London</label>
        <label class="sk-check"><input type="radio" name="pick" class="sk-radio">New York</label>
      </div>`,
  },
  {
    slug: 'content-switcher',
    name: 'Content Switcher',
    category: 'controls',
    figmaPageId: '7:31',
    description:
      'Segmented control. Rail: fill/muted; selected item is a raised pill with Semibold control/pill-label. Shape Pill rounds rail and items fully. Always use size md for views of the same content (2–4 options).',
    code: 'ContentSwitcher(items: [...], selectedIndex: 0, size: ContentSwitcherSize.md, shape: ContentSwitcherShape.defaultShape)',
    preview: `
      <div class="sk-switcher" role="tablist">
        <button class="sk-switcher__item" aria-selected="true">Day</button>
        <button class="sk-switcher__item" aria-selected="false">Week</button>
        <button class="sk-switcher__item" aria-selected="false">Month</button>
      </div>`,
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'controls',
    figmaPageId: '7:32',
    description:
      'Line tabs: indicator on one edge — outline/default unselected, intent/text selected. Segment tabs: fill/muted rail with a raised pill. Use for 2–5 sibling sections under the header.',
    code: "Tabs(items: [TabItemData(label: 'All', count: '12'), …], variant: TabVariant.lineBottom, size: TabSize.md)",
    preview: `
      <div class="sk-tabs" role="tablist">
        <button class="sk-tab" aria-selected="true">All <span class="sk-tag sk-tag--xs sk-tag--rounded">12</span></button>
        <button class="sk-tab" aria-selected="false">Open</button>
        <button class="sk-tab" aria-selected="false">Closed</button>
      </div>`,
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'controls',
    figmaPageId: '7:33',
    description:
      'Trail items in Text lg/Regular; current item Semibold intent/text. Chevron-right separators. When items exceed maxItems the middle collapses to “…”. Only for deep folder trees.',
    code: "Breadcrumb(items: [BreadcrumbItem(label: 'Home'), BreadcrumbItem(label: 'Contacts'), BreadcrumbItem(label: 'Ada Byron', state: selected)], maxItems: 4)",
    preview: `
      <nav class="sk-breadcrumb">
        <a href="#">Home</a><i data-icon="chevron-right" data-size="18"></i>
        <a href="#">Contacts</a><i data-icon="chevron-right" data-size="18"></i>
        <span aria-current="page">Ada Byron</span>
      </nav>`,
  },
  {
    slug: 'checkbox-group',
    name: 'Checkbox Group',
    category: 'controls',
    figmaPageId: '7:34',
    description:
      'Group label (content/default; Medium at lg, Regular below), then options (12px apart at lg/md, 8px below), then hint. Options are nested Checkbox instances at the matching size.',
    code: "CheckboxGroup(label: 'Notify me about', options: [...], values: {...}, size: CheckboxGroupSize.lg, hint: 'Pick at least one')",
    preview: `
      <div class="demo-stack">
        <span class="sk-field__label">Notify me about</span>
        <label class="sk-check"><input type="checkbox" class="sk-checkbox" checked>Email</label>
        <label class="sk-check"><input type="checkbox" class="sk-checkbox">SMS</label>
        <span class="sk-field__hint">Pick at least one</span>
      </div>`,
  },
  {
    slug: 'checkbox-card',
    name: 'Checkbox Card',
    category: 'controls',
    figmaPageId: '7:35',
    description:
      'Selectable card. Surface with 8px padding/radius and 1px outline/default edge; selected edge = intent/text. Row: optional icon plate · title/description · trailing lg Checkbox. Compact mode hides the checkbox.',
    code: "CheckboxCard(option: CheckboxCardOption(value: 'pro', title: 'Pro plan', description: 'Unlimited contacts'), isSelected: true)",
    preview: `
      <label class="sk-choice-card is-selected" style="max-width:320px">
        <div><strong>Pro plan</strong><p>Unlimited contacts</p></div>
        <input type="checkbox" class="sk-checkbox" checked>
      </label>`,
  },
  {
    slug: 'radio-group',
    name: 'Radio Group',
    category: 'controls',
    figmaPageId: '7:37',
    description:
      'Same layout as Checkbox Group: label, stacked Radio options, hint. Use for form questions with 2–5 short choices.',
    code: "RadioGroup(label: 'Plan', options: [...], value: selected, size: RadioGroupSize.lg)",
    preview: `
      <div class="demo-stack">
        <span class="sk-field__label">Plan</span>
        <label class="sk-check"><input type="radio" name="plan-g" class="sk-radio" checked>Monthly</label>
        <label class="sk-check"><input type="radio" name="plan-g" class="sk-radio">Yearly</label>
      </div>`,
  },
  {
    slug: 'radio-card',
    name: 'Radio Card',
    category: 'controls',
    figmaPageId: '7:38',
    description:
      'Single-choice card with the same CoreCardPaint as Checkbox Card. Optional icon plate, title and description, trailing lg Radio.',
    code: "RadioCard<String>(option: RadioCardOption(value: 'monthly', title: 'Monthly', description: '$29 / month'), groupValue: selected)",
    preview: `
      <label class="sk-choice-card is-selected" style="max-width:320px">
        <div><strong>Monthly</strong><p>$29 / month</p></div>
        <input type="radio" class="sk-radio" checked>
      </label>`,
  },
  {
    slug: 'switch-group',
    name: 'Switch Group',
    category: 'controls',
    figmaPageId: '7:40',
    description:
      'Stacked switches with a group label and optional hint. Each row is a Switch with its own label — settings that apply immediately.',
    code: "SwitchGroup(label: 'Notifications', options: [...], values: {...})",
    preview: `
      <div class="demo-stack" style="max-width:320px">
        <span class="sk-field__label">Notifications</span>
        <div class="demo-row" style="justify-content:space-between"><span>Push</span><input type="checkbox" class="sk-switch" checked></div>
        <div class="demo-row" style="justify-content:space-between"><span>Email</span><input type="checkbox" class="sk-switch"></div>
      </div>`,
  },
  {
    slug: 'tag-group',
    name: 'Tag Group',
    category: 'controls',
    figmaPageId: '7:41',
    description:
      'A wrapping run of Tags spaced 2 / 4 / 6 / 8px (xs / sm / md / lg). When tags exceed maxVisible, the rest collapse into a “+N” overflow tag — always Neutral, Filled.',
    code: 'TagGroup(tags: [...], size: TagSize.md, variant: TagVariant.outlined, maxVisible: 4)',
    preview: `
      <div class="demo-row wrap">
        <span class="sk-tag sk-tag--outlined sk-tag--rounded" data-intent="neutral">Unread</span>
        <span class="sk-tag sk-tag--solid sk-tag--rounded" data-intent="neutral">Mine</span>
        <span class="sk-tag sk-tag--outlined sk-tag--rounded" data-intent="neutral">Open</span>
        <span class="sk-tag" data-intent="neutral">+3</span>
      </div>`,
  },
  {
    slug: 'list-item',
    name: 'List Item',
    category: 'composites',
    figmaPageId: '7:43',
    description:
      'Row with 12px vertical padding. [leading] · 12 · title over subtitle · 8 · [trailing]. Tappable rows use ghost emphasis with 8px radius. Long scrolling sets of one kind → List Items.',
    code: "ListItem(title: 'Ada Byron', subtext: 'Lead · 2h ago', leading: ListItemLeadingAvatar(...), trailing: ListItemTrailingChevron(), size: ListItemSize.md, onTap: …)",
    preview: `
      <div class="sk-list-section" style="width:260px">
        <a class="sk-list-item" href="#">
          <span class="sk-list-item__leading"><span class="sk-avatar">AB</span></span>
          <span class="sk-list-item__text">
            <span class="sk-list-item__title">Ada Byron</span>
            <span class="sk-list-item__subtitle">Lead · 2h ago</span>
          </span>
          <span class="sk-list-item__trailing"><i data-icon="chevron-right"></i></span>
        </a>
      </div>`,
  },
  {
    slug: 'list-section',
    name: 'List Section',
    category: 'composites',
    figmaPageId: '7:44',
    description:
      'Segmented (default): each row its own surface piece, 4px apart, radius/surface outside. Grouped: one surface card with hairline dividers between rows. Space between sections is space/section (36).',
    code: 'ListSection(children: [...])   // segmented\nListSection(variant: ListSectionVariant.grouped, children: [...])',
    preview: `
      <div class="sk-list-section" style="max-width:280px">
        <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Wi-Fi</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-switch" checked></span></div>
        <div class="sk-list-item"><span class="sk-list-item__text"><span class="sk-list-item__title">Bluetooth</span></span><span class="sk-list-item__trailing"><input type="checkbox" class="sk-switch"></span></div>
      </div>`,
  },
  {
    slug: 'slidable-list-item',
    name: 'Slidable List Item',
    category: 'composites',
    figmaPageId: '7:45',
    description:
      'A List Item that slides to reveal actions. Actions pane: Tertiary md buttons in their own intent. Swipe pane commits one action. Start and end panes both supported.',
    code: 'SlidableListItem(endAction: SlidableListItemActionsPane(actions: [...]), child: ListItem(...))',
    preview: `
      <div style="display:flex;width:280px;border-radius:12px;overflow:hidden;background:var(--danger-subtle);align-items:stretch">
        <div class="sk-list-item" style="flex:1;background:var(--surface-default);padding:12px 16px;min-height:56px;border-radius:0">
          <span class="sk-list-item__text">
            <span class="sk-list-item__title">Conversation</span>
            <span class="sk-list-item__subtitle">Swipe for actions</span>
          </span>
        </div>
        <button type="button" aria-label="Delete" style="width:56px;border:0;background:var(--danger-fill);color:var(--danger-on-fill);display:grid;place-content:center;cursor:pointer;flex:none">
          <i data-icon="trash-01"></i>
        </button>
      </div>`,
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: 'composites',
    figmaPageId: '7:46',
    description:
      'Expandable sections with List Item-style headers: optional leading, title Text 2xl/Semibold, subtitle, mandatory lg chevron. Content appears 12px below the header.',
    code: "Accordion(children: [AccordionChild(title: 'Billing', subtext: 'Plan, invoices', children: [...])])",
    preview: `
      <div class="sk-list-section" style="max-width:280px">
        <button class="sk-list-item" type="button">
          <span class="sk-list-item__leading"><span class="sk-ficon sk-ficon--sm"><i data-icon="credit-card-01"></i></span></span>
          <span class="sk-list-item__text"><span class="sk-list-item__title">Billing</span><span class="sk-list-item__subtitle">Plan, invoices</span></span>
          <span class="sk-list-item__trailing"><i data-icon="chevron-up"></i></span>
        </button>
        <div style="padding:0 16px 14px;color:var(--content-muted);font:400 13px/18px var(--font-sans)">Manage your plan and download invoices.</div>
      </div>`,
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'composites',
    figmaPageId: '7:47',
    description:
      'Tone-only container: surface/default on the canvas, no shadow, transparent 1px edge, continuous corners at radius/surface (24). No padding of its own — content uses 16. Summaries mixing text, numbers, actions → Card. Never a card in a card.',
    code: 'HRCard(child: Padding(padding: EdgeInsets.all(16), child: …), onTap: …, enabled: true)',
    preview: `
      <div class="sk-card" style="max-width:280px;padding:16px">
        <p class="sk-type-label-md" style="color:var(--content-muted);margin:0 0 4px">Revenue</p>
        <p class="sk-type-title-md" style="margin:0">$12,480</p>
        <p class="sk-type-body-sm" style="color:var(--success-text);margin:8px 0 0">+12% this week</p>
      </div>`,
  },
  {
    slug: 'alert',
    name: 'Alert',
    category: 'composites',
    figmaPageId: '7:48',
    description:
      'Soft emphasis of the intent: intent/subtle fill, 1px intent/border, heading + description + icon in intent/text. Use for problems/status that stay until fixed. Up to 2 Link actions; optional close.',
    code: "Alert(heading: 'Payment failed', description: 'Update your card to keep your plan.', semanticColor: SemanticColor.error, primaryAction: AlertAction(text: 'Update card', onPressed: …))",
    preview: `
      <div class="sk-alert" data-intent="danger" style="max-width:400px">
        <i data-icon="alert-circle" data-size="20"></i>
        <div><strong>Payment failed</strong><p>Update your card to keep your plan.</p>
          <button class="sk-btn sk-btn--link" data-intent="danger">Update card</button>
        </div>
      </div>`,
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: 'composites',
    figmaPageId: '7:49',
    description:
      'A transient Snackbar shown by HRUToast and auto-dismissed. Each type fixes the intent and icon: Success, Error, Warning, Info. System events the person didn’t trigger — never for errors the person must act on.',
    code: "HRUToast.showSuccess(context, title: 'Changes saved')",
    preview: `
      <div class="sk-snackbar" data-intent="success" style="max-width:360px">
        <i data-icon="check-circle" data-size="20"></i>
        <div><strong>Changes saved</strong></div>
      </div>`,
  },
  {
    slug: 'snackbar',
    name: 'Snackbar',
    category: 'composites',
    figmaPageId: '7:50',
    description:
      'Inverse surface: inverse/surface plane, title + optional description, link action and close. Confirm something the person just did, with Undo. One at a time — a new one replaces the old.',
    code: "Snackbar(title: 'Contact saved', description: 'Ada Byron was added to Leads.', icon: HRUIcons.checkCircle, linkLabel: 'Undo', onLinkTap: …)",
    preview: `
      <div class="sk-snackbar" data-intent="success" style="max-width:360px">
        <i data-icon="check-circle" data-size="20"></i>
        <div><strong>Contact saved</strong><p>Ada Byron was added to Leads.</p></div>
        <button class="sk-btn sk-btn--link">Undo</button>
      </div>`,
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'composites',
    figmaPageId: '7:51',
    description:
      'Inverse bubble: inverse/surface with inverse/content Text lg/Regular, 8px radius, 16px padding, Elevation/Floating, and a 16×8 arrow. Explain an icon/control on long press.',
    code: "HRTooltip(message: 'Visible to your team only', preferredAlignment: TooltipAlignment.vertical, child: Icon(...))",
    preview: `
      <div class="demo-row" style="align-items:center;gap:12px">
        <i data-icon="info-circle" data-size="20"></i>
        <div class="sk-tooltip">Visible to your team only</div>
      </div>`,
  },
  {
    slug: 'context-menu',
    name: 'Context Menu',
    category: 'composites',
    figmaPageId: '7:52',
    description:
      'Floating menu on tap / long-press. Panel: surface/overlay, 1px outline/default, 8px radius, Elevation/Floating. 2–7 actions on one item. Destructive rows paint danger/text.',
    code: "ContextMenu(items: [ContextMenuItem(label: 'Edit', leadingIcon: HRUIcons.edit02), ContextMenuItem(label: 'Delete', type: destructive)], child: …)",
    preview: `
      <div class="sk-menu" style="width:200px">
        <button class="sk-menu__item" type="button"><i data-icon="edit-02"></i>Edit</button>
        <button class="sk-menu__item" type="button"><i data-icon="copy-01"></i>Duplicate</button>
        <div class="sk-menu__sep"></div>
        <button class="sk-menu__item sk-menu__item--danger" type="button"><i data-icon="trash-01"></i>Delete</button>
      </div>`,
  },
  {
    slug: 'empty-state',
    name: 'Empty State',
    category: 'composites',
    figmaPageId: '7:53',
    description:
      'Centered column, max 352px: media → title + description → actions. Media is a circular Featured Icon or empty-state Illustration. Say what will appear + one action.',
    code: "EmptyState(title: 'No contacts yet', description: 'Import a CSV or add your first contact.', size: EmptyStateSize.md, …)",
    preview: `
      <div class="sk-empty" style="max-width:280px;text-align:center">
        <span class="sk-featured sk-featured--lg" data-intent="neutral"><i data-icon="users-01" data-size="24"></i></span>
        <strong>No contacts yet</strong>
        <p>Import a CSV or add your first contact.</p>
        <button class="sk-btn">Add contact</button>
      </div>`,
  },
  {
    slug: 'mobile-header',
    name: 'Mobile Header',
    category: 'composites',
    figmaPageId: '7:54',
    description:
      'App bar, 70px tall on surface/canvas. Every screen uses size sm with Back, title and subtitle. Actions are icons of one size; Search last. Large titles are not used in new work.',
    code: "MobileHeader(title: MobileHeaderTitle(title: 'Contacts'), subtitle: '1,204 people', size: MobileHeaderSize.sm, leadingAction: BackLeadingAction())",
    preview: `
      <header class="sk-header" style="max-width:393px;background:var(--surface-canvas);border-radius:12px">
        <div class="sk-header__leading"><button class="sk-action" aria-label="Back"><i data-icon="arrow-left"></i></button></div>
        <div class="sk-header__title"><h1>Contacts</h1><p>1,204 people</p></div>
        <div class="sk-header__actions">
          <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>
          <button class="sk-action" aria-label="More"><i data-icon="dots-horizontal"></i></button>
        </div>
      </header>`,
  },
  {
    slug: 'bottom-navigation-bar',
    name: 'Bottom Navigation Bar',
    category: 'composites',
    figmaPageId: '7:55',
    description:
      'Flat bar variants exist for legacy. Island (new navigation): floating nav island (3–5 labelled items) + optional action island. Nav left · actions right. More than 5 nav + action → collapse to 3 + More.',
    code: 'HRBottomNavigationBar(items: [...], selectedIndex: 0, variant: BottomNavigationItemVariant.withBgAndTopBorder)',
    preview: `
      <nav style="width:300px;padding:8px">
        <div class="sk-island-nav__bar">
          <button class="sk-island-nav__item" type="button"><i data-icon="home-line"></i><span>Home</span></button>
          <button class="sk-island-nav__item" type="button" aria-current="page"><i data-icon="users-01"></i><span>Contacts</span></button>
          <button class="sk-island-nav__item" type="button"><i data-icon="calendar"></i><span>Calendar</span></button>
          <button class="sk-island-nav__item" type="button"><i data-icon="dots-grid"></i><span>More</span></button>
        </div>
      </nav>`,
  },
  {
    slug: 'modal-bottom-sheet',
    name: 'Modal Bottom Sheet',
    category: 'composites',
    figmaPageId: '7:56',
    description:
      'Legacy Modal Bottom Sheet (8px top corners) and BottomSheetv2 (iOS 26 / HIG): Medium floats 8px in with radius/sheet 40; Large is edge-to-edge. Header always shows a close. Use for lists, forms, several answers — never stack sheets.',
    code: 'showHRModalBottomSheet(detent: medium | large, title, subtitle, actions: close | cancelConfirm, onConfirm, body)',
    preview: `
      <div class="sk-sheet sk-sheet--static" style="width:280px;position:relative">
        <div class="sk-sheet__grabber"></div>
        <div class="sk-sheet__header">
          <button class="sk-sheet__hbtn" aria-label="Close"><i data-icon="x-close"></i></button>
          <div class="sk-sheet__title-block"><div class="sk-sheet__title">Assign to</div></div>
          <button class="sk-sheet__hbtn sk-sheet__hbtn--placeholder"></button>
        </div>
        <div class="sk-sheet__body"><p style="color:var(--content-muted);margin:0;font:400 13px/18px var(--font-sans)">Pick a teammate</p></div>
        <div class="sk-sheet__footer"><button class="sk-btn sk-btn--block sk-btn--sm">Confirm</button></div>
      </div>`,
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    category: 'composites',
    figmaPageId: '2069:1786',
    description:
      'A short, blocking question that must be answered before the task continues. Use only for: confirming an irreversible action, leaving with unsaved changes, or a system warning. Actions: One (OK), Two (Secondary + Primary), or Two stacked. Destructive primary uses Danger intent. Scrim tap cancels except Actions=One.',
    code: 'showHRDialog(title, description, actions: one | two | twoStacked, primaryLabel, secondaryLabel, isDestructive, icon)',
    preview: `
      <div class="sk-dialog" style="max-width:311px">
        <strong>Delete Ada Byron?</strong>
        <p>This can’t be undone. Related deals stay, but the contact is removed.</p>
        <div class="sk-dialog__actions">
          <button class="sk-btn sk-btn--secondary">Cancel</button>
          <button class="sk-btn" data-intent="danger">Delete</button>
        </div>
      </div>`,
  },
  {
    slug: 'action-group',
    name: 'Action Group',
    category: 'composites',
    figmaPageId: '7:57',
    description:
      'A row of header/toolbar actions, 8px apart. Icon actions are neutral ActionIcons at 4xl (40px) with optional Badge. Text actions are Link buttons (sm). Used as Mobile Header’s trailing slot.',
    code: 'ActionGroup(children: [ActionGroupChildIcon(icon: HRUIcons.searchSm), ActionGroupChildIcon(icon: HRUIcons.bell01, badge: Badge(3))])',
    preview: `
      <div class="demo-row">
        <button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>
        <button class="sk-action" aria-label="Notifications"><i data-icon="bell-01"></i><span class="sk-badge">3</span></button>
        <button class="sk-btn sk-btn--link sk-btn--sm">Save</button>
      </div>`,
  },
  {
    slug: 'avatar-group',
    name: 'Avatar Group',
    category: 'composites',
    figmaPageId: '7:58',
    description:
      'Overlapping stack of Avatars; each steps ⅔ of the avatar width to the right. Avatars keep their 1px outline edge. No overflow count in code — trim the list yourself.',
    code: 'AvatarGroup(avatars: [Avatar(child: AvatarChildText("Ada Byron"), size: AvatarSize.sm), …])',
    preview: `
      <div class="sk-avatar-group">
        <span class="sk-avatar sk-avatar--sm">AB</span>
        <span class="sk-avatar sk-avatar--sm">JD</span>
        <span class="sk-avatar sk-avatar--sm">SK</span>
      </div>`,
  },
  {
    slug: 'draggable',
    name: 'Draggable',
    category: 'composites',
    figmaPageId: '7:59',
    description:
      'A reorderable chip. Soft intent tint plate with drag handle, content pill (title + subtitle), and close. Dragging: accent/subtle plate, accent/border ring, Elevation/Overlay.',
    code: "HRDraggable(title: 'Qualified', subtitle: '12 deals', size: DraggableSize.md, semanticColor: SemanticColor.primary, onRemove: …)",
    preview: `
      <div class="demo-row" style="padding:6px;background:var(--accent-subtle);border-radius:10px;max-width:280px">
        <i data-icon="dots-grid" data-size="20"></i>
        <div style="flex:1;background:var(--surface-default);border-radius:4px;padding:8px 10px">
          <strong style="font-size:14px">Qualified</strong>
          <div style="font-size:12px;color:var(--content-muted)">12 deals</div>
        </div>
        <button class="sk-action" aria-label="Remove"><i data-icon="x-close" data-size="16"></i></button>
      </div>`,
  },
  {
    slug: 'date-range-picker',
    name: 'Date Range Picker',
    category: 'pickers',
    figmaPageId: '7:61',
    description:
      'Field opens a Modal Bottom Sheet with a month calendar. Range ends: intent/fill circles; between them intent/subtle. Today: 8px intent/text dot. Weeks start Sunday by default.',
    code: 'DateRangePicker(initialStartDate: …, initialEndDate: …, localization: DateRangePickerLocalization(title: "Select dates"), onChanged: …)',
    preview: `
      <button class="sk-input sk-input--select" type="button" style="max-width:280px">
        <i data-icon="calendar" data-size="20"></i>
        <span class="value">Mar 12 – Mar 18</span>
        <i data-icon="chevron-down" data-size="20"></i>
      </button>`,
  },
  {
    slug: 'time-picker',
    name: 'Time Picker',
    category: 'pickers',
    figmaPageId: '7:62',
    description:
      'Pin wheels in a Modal Bottom Sheet. Wheel 240px tall, 48px rows. Selected row Semibold intent/text between outline rules. Columns: hour, minute, and AM/PM in 12-hour mode.',
    code: "showTimePickerSheet(context, initialTime: TimeOfDay(hour: 9, minute: 30), use24HourFormat: false, minuteInterval: 5)",
    preview: `
      <div class="sk-time-wheel" style="max-width:280px;text-align:center;padding:16px;background:var(--surface-default);border-radius:16px">
        <div class="demo-row" style="justify-content:center;gap:24px;font-variant-numeric:tabular-nums">
          <span style="color:var(--content-subtle)">08</span>
          <strong style="color:var(--accent-text);font-size:18px">09</strong>
          <span style="color:var(--content-subtle)">10</span>
          <span style="color:var(--content-muted)">:</span>
          <strong style="color:var(--accent-text);font-size:18px">30</strong>
          <strong style="color:var(--accent-text)">AM</strong>
        </div>
      </div>`,
  },
]

export const categoryLabels: Record<ComponentCategory, string> = {
  atoms: 'Atoms',
  controls: 'Controls',
  composites: 'Composites',
  pickers: 'Pickers',
}

export function getComponent(slug: string) {
  return components.find((c) => c.slug === slug)
}

export function componentsByCategory(category: ComponentCategory) {
  return components.filter((c) => c.category === category)
}
