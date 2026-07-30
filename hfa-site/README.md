# hfa-site

Public marketing site for HFA Group.

## Stack

- Astro 5 (static output, view transitions, prefetch)
- Tailwind 4 (via `@tailwindcss/vite`, tokens in `src/styles/globals.css`)
- MDX for long-form (essays + customer stories)
- TypeScript strict, Biome for lint/format
- Deployed to Vercel

## Local development

```bash
pnpm install
pnpm dev         # http://localhost:4321
pnpm build       # static output → ./dist
pnpm check       # astro type check
pnpm lint        # biome
pnpm format      # biome --write
```

## Layout

```
src/
  components/   Reusable UI (Nav, Footer, Thesis, NumbersStrip, …)
  content/      MDX collections (writing/, customers/)
  layouts/      Base, Page, Essay
  lib/          tokens, motion, small helpers
  pages/        Route files (each maps to a URL)
  styles/       Global CSS + Tailwind theme
public/         Static assets served as-is (favicon, images, etc.)
```

## Content

Both `writing` and `customers` are Astro content collections defined in
`src/content.config.ts`. Add an `.mdx` file under the corresponding
directory with the required frontmatter and it appears on the index and
gets its own detail page automatically.

## Design system

All design tokens live in `src/styles/globals.css` under the Tailwind v4
`@theme` block. To retone the site, edit that file — do not scatter
color/type values through components.
