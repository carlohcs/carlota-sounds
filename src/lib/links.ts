const SITE_HOST = 'carlota-sounds.art'

/** True for absolute http(s) links that leave the site. */
export function isExternal(href: string): boolean {
  if (!/^https?:\/\//i.test(href)) return false
  const host = new URL(href).hostname.replace(/^www\./, '')
  return host !== SITE_HOST
}

/**
 * Attributes for a link: external links open in a new tab, with noopener/noreferrer so the
 * opened page cannot reach this one. Spread onto the <a>: `<a href={url} {...linkAttrs(url)}>`.
 */
export function linkAttrs(href: string): { target?: '_blank'; rel?: string } {
  return isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
