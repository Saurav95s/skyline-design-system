import { components, categoryLabels, type ComponentCategory } from './components'
import { foundations } from './foundations'
import { patterns } from './patterns'

export type NavItem = { label: string; to: string }
export type NavGroup = { label: string; items: NavItem[]; collapsible?: boolean }

export const topNav: NavItem[] = [
  { label: 'Overview', to: '/' },
  { label: 'Principles', to: '/principles' },
  { label: 'Foundations', to: '/foundations' },
  { label: 'Components', to: '/components' },
  { label: 'Patterns', to: '/patterns' },
]

export const foundationGroups: NavGroup[] = [
  {
    label: 'Foundations',
    items: [
      ...foundations.flatMap((f) =>
        f.slug === 'colour'
          ? [
              { label: f.name, to: `/foundations/${f.slug}` },
              { label: 'Colour tokens', to: '/foundations/colour-tokens' },
            ]
          : [{ label: f.name, to: `/foundations/${f.slug}` }],
      ),
    ],
  },
]

export const patternGroups: NavGroup[] = [
  {
    label: 'Decisions',
    items: patterns
      .filter((p) => p.kind === 'decision')
      .map((p) => ({ label: p.name.split(':')[0], to: `/patterns/${p.slug}` })),
  },
  {
    label: 'Patterns',
    items: patterns
      .filter((p) => p.kind === 'pattern')
      .map((p) => ({ label: p.name, to: `/patterns/${p.slug}` })),
  },
]

export const componentGroups: NavGroup[] = (
  ['atoms', 'controls', 'composites', 'pickers'] as ComponentCategory[]
).map((cat) => ({
  label: categoryLabels[cat],
  collapsible: true,
  items: components
    .filter((c) => c.category === cat)
    .map((c) => ({ label: c.name, to: `/components/${c.slug}` })),
}))

export const principleGroups: NavGroup[] = [
  {
    label: 'Principles',
    items: [{ label: 'Design principles', to: '/principles' }],
  },
]

export function sidebarForPath(pathname: string): { title: string; groups: NavGroup[] } {
  if (pathname.startsWith('/components')) {
    return { title: 'Components', groups: componentGroups }
  }
  if (pathname.startsWith('/foundations')) {
    return { title: 'Foundations', groups: foundationGroups }
  }
  if (pathname.startsWith('/patterns')) {
    return { title: 'Patterns', groups: patternGroups }
  }
  if (pathname.startsWith('/principles')) {
    return { title: 'Principles', groups: principleGroups }
  }
  return {
    title: 'Skyline',
    groups: [
      {
        label: 'Start',
        items: [
          { label: 'Overview', to: '/' },
          { label: 'Principles', to: '/principles' },
          { label: 'Foundations', to: '/foundations' },
          { label: 'Components', to: '/components' },
          { label: 'Patterns', to: '/patterns' },
        ],
      },
    ],
  }
}

/** @deprecated use sidebarForPath */
export const navGroups = [
  ...principleGroups,
  ...foundationGroups,
  ...patternGroups,
  ...componentGroups,
]
