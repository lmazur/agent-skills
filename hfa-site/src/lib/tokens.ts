export const nav = [
  { href: '/product', label: 'Product' },
  { href: '/customers', label: 'Customers' },
  { href: '/writing', label: 'Writing' },
  { href: '/about', label: 'About' },
  { href: '/careers', label: 'Careers' },
] as const

export const siteMeta = {
  name: 'HFA Group',
  tagline: 'Placeholder positioning line — edit in src/lib/tokens.ts',
  description:
    'HFA Group is [placeholder — one sentence about what the company does and who it serves].',
  url: 'https://hfa-group.com',
  emailContact: 'hello@hfa-group.com',
  emailCareers: 'careers@hfa-group.com',
} as const
