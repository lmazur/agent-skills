import type { APIContext } from 'astro'
import { siteMeta } from '~/lib/tokens'

export function GET(context: APIContext) {
  const site = (context.site ?? new URL(siteMeta.url)).toString().replace(/\/$/, '')
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${site}/sitemap-index.xml`, ''].join(
    '\n',
  )
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } })
}
