import {isIndexable} from './siteUrl.server'

/** GTM container IDs look like GTM-ABC1234. Anything else is ignored. */
const GTM_ID = /^GTM-[A-Z0-9]+$/

/**
 * The Google Tag Manager container to load for this request, or null.
 *
 * Read from GTM_ID at request time, so the container can be added, swapped or
 * removed in Netlify's environment variables without a code change (a redeploy
 * picks it up).
 *
 * Loads only where real visitors are: the same public-host rule that decides
 * indexing (so never on *.netlify.app, deploy previews or localhost), and never
 * while an editor is previewing drafts. Otherwise test traffic and editors'
 * own visits would be counted. The Studio is served as static files, so this
 * never renders there.
 *
 * The ID is validated because it is written into an inline script.
 */
export function gtmContainerId(request: Request, {preview}: {preview: boolean}): string | null {
  const id = process.env.GTM_ID?.trim().toUpperCase()
  if (!id || !GTM_ID.test(id)) return null
  if (preview || !isIndexable(request)) return null
  return id
}
