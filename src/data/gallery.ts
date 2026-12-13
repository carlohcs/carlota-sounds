/**
 * Photos for the About section. Drop .jpg/.jpeg/.png/.webp files in src/assets/gallery/ and they
 * show up automatically, sorted by file name (prefix with 01-, 02-… to set the order).
 *
 * Describe each photo here for screen readers, keyed by file name. Photos without an entry
 * get the generic description below.
 */
export const galleryAlt: Record<string, { 'pt-br': string; en: string }> = {
  // '01-locomotiva.jpg': {
  //   'pt-br': 'Carlos tocando guitarra dentro de uma caldeira antiga de locomotiva, cercado de mata',
  //   en: 'Carlos playing guitar inside an old locomotive boiler, surrounded by forest',
  // },
}

export const galleryAltFallback = {
  'pt-br': 'Carlos Henrique tocando guitarra',
  en: 'Carlos Henrique playing guitar',
} as const
