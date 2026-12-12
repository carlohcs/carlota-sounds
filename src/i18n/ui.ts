export const locales = ['pt-br', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'pt-br'

/** BCP 47 tag used in <html lang> and og:locale */
export const htmlLang: Record<Locale, string> = { 'pt-br': 'pt-BR', en: 'en' }
export const ogLocale: Record<Locale, string> = { 'pt-br': 'pt_BR', en: 'en_US' }

export const ui = {
  'pt-br': {
    'site.tagline': 'Um reflexo de sons',
    'site.description':
      'Carlota Sounds é o projeto instrumental de Carlos Henrique, produtor e guitarrista brasileiro. Músicas sobre solidão, euforia e o silêncio entre elas. Ouça com fones de ouvido.',
    'nav.releases': 'Lançamentos',
    'nav.videos': 'Vídeos',
    'nav.links': 'Links',
    'lang.switch': 'English',
    'lang.switchLabel': 'Read this page in English',
    'footer.listen': 'Ouça onde estiver',
    'placeholder.title': 'Novo site em construção',
    'placeholder.body': 'Enquanto isso, as músicas estão em todas as plataformas.',
    'release.single': 'Single',
    'release.ep': 'EP',
    'release.album': 'Álbum',
    'release.cover': 'Cover',
    'release.with': 'com',
  },
  en: {
    'site.tagline': 'A reflection of sounds',
    'site.description':
      'Carlota Sounds is the instrumental project of Carlos Henrique, a Brazilian producer and guitarist. Pieces about loneliness, euphoria and the quiet between them. Best heard with headphones.',
    'nav.releases': 'Releases',
    'nav.videos': 'Videos',
    'nav.links': 'Links',
    'lang.switch': 'Português',
    'lang.switchLabel': 'Ler esta página em português',
    'footer.listen': 'Listen wherever you are',
    'placeholder.title': 'New site on the way',
    'placeholder.body': 'Meanwhile, the music is on every platform.',
    'release.single': 'Single',
    'release.ep': 'EP',
    'release.album': 'Album',
    'release.cover': 'Cover',
    'release.with': 'with',
  },
} as const satisfies Record<Locale, Record<string, string>>

export type UIKey = keyof (typeof ui)['pt-br']

export function useTranslations(locale: Locale) {
  return (key: UIKey) => ui[locale][key] ?? ui[defaultLocale][key]
}

export function toLocale(value: string | undefined): Locale {
  return (locales as readonly string[]).includes(value ?? '') ? (value as Locale) : defaultLocale
}

/** Prefix a site path with the locale segment (default locale has none). */
export function localizePath(path: string, locale: Locale) {
  const clean = path.startsWith('/') ? path : `/${path}`
  return locale === defaultLocale ? clean : `/${locale}${clean === '/' ? '/' : clean}`
}
