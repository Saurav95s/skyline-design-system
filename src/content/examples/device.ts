import type { ExampleBlock } from '../../components/ExampleGallery'

/** Shared iPhone 393×852 device shell matching Skyline Figma guide frames */

export type PhoneOpts = {
  label?: string
  title?: string
  subtitle?: string
  back?: boolean
  actions?: string
  body: string
  island?: boolean
  /** Extra layers inside the screen (sheet, dialog, scrim) */
  overlays?: string
  noHeader?: boolean
  caption?: string
}

export function phone(opts: PhoneOpts): string {
  const {
    label,
    title = 'Screen',
    subtitle = '',
    back = true,
    actions = `<button class="sk-action" aria-label="Search"><i data-icon="search-lg"></i></button>`,
    body,
    island = false,
    overlays = '',
    noHeader = false,
  } = opts

  const header = noHeader
    ? ''
    : `<header class="sk-header">
        <div class="sk-header__leading">${
          back
            ? `<button class="sk-action" aria-label="Back"><i data-icon="arrow-left"></i></button>`
            : ''
        }</div>
        <div class="sk-header__title"><h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ''}</div>
        <div class="sk-header__actions">${actions}</div>
      </header>`

  const nav = island
    ? `<nav class="sk-island-nav">
        <div class="sk-island-nav__bar">
          <button class="sk-island-nav__item"><i data-icon="home-line"></i><span>Home</span></button>
          <button class="sk-island-nav__item" aria-current="page"><i data-icon="users-01"></i><span>Contacts</span></button>
          <button class="sk-island-nav__item"><i data-icon="calendar"></i><span>Calendar</span></button>
          <button class="sk-island-nav__item"><i data-icon="dots-grid"></i><span>More</span></button>
        </div>
      </nav>`
    : ''

  return `
    <div class="sk-screen" data-radius="target">
      ${label ? `<span class="sk-screen__label">${label}</span>` : ''}
      <div class="sk-statusbar"></div>
      ${header}
      <main class="sk-body${island ? ' sk-body--island' : ''}">
        ${body}
      </main>
      ${nav}
      ${overlays}
      ${island ? '' : '<div class="sk-home-indicator"></div>'}
    </div>`
}

export function phoneExample(title: string, opts: PhoneOpts): ExampleBlock {
  const { caption, ...phoneOpts } = opts
  return {
    title,
    caption,
    phone: true,
    html: phone(phoneOpts),
  }
}
