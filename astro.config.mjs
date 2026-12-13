// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'

const site = 'https://carlota-sounds.art'

/**
 * pt-BR and English paths of the same page. Release pages use translated segments
 * (/musicas/<slug> <-> /en/music/<slug>); everything else only differs by the /en prefix.
 * Mirrors alternatesFor/releaseAlternates in src/i18n/ui.ts.
 * @param {string} pathname
 */
function alternatePaths(pathname) {
  const path = pathname.replace(/\/$/, '') || '/'
  const release = path.match(/^(?:\/en\/music|\/musicas)\/([^/]+)$/)
  if (release) return { 'pt-BR': `/musicas/${release[1]}`, en: `/en/music/${release[1]}` }
  const base = path === '/en' ? '/' : path.replace(/^\/en(?=\/)/, '')
  return { 'pt-BR': base, en: base === '/' ? '/en' : `/en${base}` }
}

export default defineConfig({
  site,
  // No trailing slash anywhere: matches canonical URLs, hreflang and the sitemap
  trailingSlash: 'never',

  i18n: {
    defaultLocale: 'pt-br',
    locales: ['pt-br', 'en'],
    routing: { prefixDefaultLocale: false },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      serialize(item) {
        const paths = alternatePaths(new URL(item.url).pathname)
        item.links = Object.entries(paths).map(([lang, path]) => ({ lang, url: new URL(path, site).href }))
        return item
      },
    }),
  ],
})
