export const principlesIntro =
  'Six principles behind every Skyline rule. When a guide doesn’t cover a case, decide with these.'

export const principles = [
  {
    number: '01',
    title: 'Meaning before appearance',
    body: 'Pick the job first, then the token. Accent means the next step, status colours mean status, decorative hues mean nothing.',
    example: 'accent = the one next step',
  },
  {
    number: '02',
    title: 'Same job, same component',
    body: 'People recognise a pattern before they read it. A new pattern needs a reason no existing one can do the job.',
    example: 'every delete asks with the same Dialog',
  },
  {
    number: '03',
    title: 'Hierarchy without noise',
    body: 'Group with space, type weight and content colour before adding lines, boxes or shadows.',
    example: 'dark → grey → light grey',
  },
  {
    number: '04',
    title: 'Predictable geometry',
    body: 'A few fixed values explain every screen: spacing 4 to 36, one radius per element, 44 targets.',
    example: 'one value per job: 4 · 8 · 24 · full',
  },
  {
    number: '05',
    title: 'Accessible in every state and theme',
    body: '4.5:1 text, 44 iOS / 48 Android targets, never colour alone, visible focus, all four colour modes.',
    example: '44 targets · colour + word',
  },
  {
    number: '06',
    title: 'One source of truth',
    body: 'Each topic has one guide. A rule is approved only when the guide, the Figma component and the code agree.',
    example: 'Guide = Figma = Code',
  },
]
