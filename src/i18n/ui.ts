export const locales = ['pt-br', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'pt-br'

/** BCP 47 tag used in <html lang>, hreflang and date formatting */
export const htmlLang: Record<Locale, string> = { 'pt-br': 'pt-BR', en: 'en' }
export const ogLocale: Record<Locale, string> = { 'pt-br': 'pt_BR', en: 'en_US' }

export const ui = {
  'pt-br': {
    'site.tagline': 'Um reflexo de sons',
    'site.description':
      'Lo-fi e chillout instrumental do produtor brasileiro Carlos Henrique, com guitarra, violão e teclado. Singles e EPs para ouvir com calma no Spotify e YouTube.',
    'nav.skip': 'Pular para o conteúdo',
    'nav.home': 'Página inicial do Carlota Sounds',
    'nav.homeCrumb': 'Início',
    'nav.releases': 'Lançamentos',
    'nav.videos': 'Vídeos',
    'nav.about': 'Sobre',
    'nav.links': 'Links',
    'nav.menu': 'Navegação principal',
    'lang.switch': 'English',
    'lang.switchLabel': 'Read this page in English',
    'footer.listen': 'Ouça',
    'footer.explore': 'Explore',
    'footer.follow': 'Siga',
    'footer.platforms': 'Carlota Sounds nas plataformas',
    'hero.latest': 'Lançamento mais recente',
    'release.single': 'Single',
    'release.ep': 'EP',
    'release.album': 'Álbum',
    'release.cover': 'Cover',
    'release.with': 'com',
    'list.and': 'e',
    'release.playOn': 'Tocar no Spotify',
    'release.playerTitle': 'Player do Spotify',
    'share.button': 'Compartilhar',
    'share.copied': 'Link copiado',
    'share.text': 'Ouça "{title}", de Carlota Sounds',
    'release.alsoOn': 'Também em',
    'release.tracks': 'Faixas',
    'release.total': 'Duração total',
    'release.released': 'Lançado em',
    'release.about':
      '{kind} de lo-fi e chillout instrumental de Carlota Sounds, projeto do músico e produtor brasileiro Carlos Henrique. {tracks}. Ouça no Spotify ou nas outras plataformas abaixo.',
    'release.oneTrack': '1 faixa, {duration}',
    'release.manyTracks': '{n} faixas, {duration} no total',
    'release.all': 'Todos os lançamentos',
    'release.newer': 'Mais recente',
    'release.older': 'Anterior',
    'releases.lede': 'Todos os singles e EPs de lo-fi e chillout instrumental, do mais recente ao mais antigo.',
    'videos.lede': 'Clipes e vídeos mais recentes.',
    'videos.prev': 'Vídeos anteriores',
    'reels.title': 'Reels',
    'reels.lede': 'Os últimos reels no Instagram.',
    'reels.list': 'Lista de reels',
    'reels.prev': 'Reels anteriores',
    'reels.next': 'Próximos reels',
    'reels.watch': 'Ver no Instagram',
    'reels.follow': 'Seguir no Instagram',
    'videos.next': 'Próximos vídeos',
    'videos.list': 'Lista de vídeos',
    'videos.all': 'Ver a playlist completa no YouTube',
    'video.watch': 'Assistir',
    'release.video': 'Vídeo',
    'release.videos': 'Vídeos',
    'about.body1':
      'Produtor e artista brasileiro, Carlota Sounds é produto da expressão íntima do autor. É um trabalho em que se exploram os sentimentos mais profundos: desde a solidão, a euforia até as reflexões mais amplas. As músicas baseiam-se na exploração de instrumentos musicais, tendo como voz de suporte.',
    'about.body2': 'Que o reflexo destes esteja com você.',
    'about.photoAlt': 'Carlos Henrique, o músico por trás do Carlota Sounds',
    'gallery.title': 'Fotos',
    'consent.label': 'Consentimento para o Google Analytics',
    'consent.text': 'Usamos o Google Analytics para entender como o site é visitado. Ele só é ativado se você aceitar.',
    'consent.accept': 'Aceitar',
    'consent.decline': 'Recusar',
    'consent.manage': 'Preferências de cookies',
    'notFound.title': 'Página não encontrada',
    'notFound.body': 'O endereço pode ter mudado. As músicas continuam todas aqui.',
    'notFound.home': 'Ir para o início',
    'gallery.list': 'Galeria de fotos',
    'gallery.prev': 'Fotos anteriores',
    'gallery.next': 'Próximas fotos',
    'lightbox.label': 'Foto ampliada',
    'lightbox.open': 'Ampliar foto',
    'lightbox.close': 'Fechar',
    'lightbox.prev': 'Foto anterior',
    'lightbox.next': 'Próxima foto',
    'lightbox.of': 'de',
    'links.title': 'Links',
    'links.heading': 'Carlota Sounds: links para ouvir e seguir',
    'links.description': 'Ouça o Carlota Sounds no Spotify, Apple Music, Deezer e YouTube, e acompanhe no Instagram.',
    'links.listen': 'Ouça',
    'links.follow': 'Siga o Carlota Sounds',
    'links.followOn': 'Seguir no {name}',
    'links.latestVideo': 'Vídeo mais recente',
    'links.site': 'Visitar o site',
  },
  en: {
    'site.tagline': 'A reflection of sounds',
    'site.description':
      'Instrumental lo-fi and chillout by Brazilian producer Carlos Henrique, on guitar, acoustic guitar and keys. Singles and EPs to unwind to on Spotify and YouTube.',
    'nav.skip': 'Skip to content',
    'nav.home': 'Carlota Sounds home page',
    'nav.homeCrumb': 'Home',
    'nav.releases': 'Releases',
    'nav.videos': 'Videos',
    'nav.about': 'About',
    'nav.links': 'Links',
    'nav.menu': 'Main navigation',
    'lang.switch': 'Português',
    'lang.switchLabel': 'Ler esta página em português',
    'footer.listen': 'Listen',
    'footer.explore': 'Explore',
    'footer.follow': 'Follow',
    'footer.platforms': 'Carlota Sounds on streaming and social platforms',
    'hero.latest': 'Latest release',
    'release.single': 'Single',
    'release.ep': 'EP',
    'release.album': 'Album',
    'release.cover': 'Cover',
    'release.with': 'with',
    'list.and': 'and',
    'release.playOn': 'Play on Spotify',
    'release.playerTitle': 'Spotify player',
    'share.button': 'Share',
    'share.copied': 'Link copied',
    'share.text': 'Listen to "{title}" by Carlota Sounds',
    'release.alsoOn': 'Also on',
    'release.tracks': 'Tracks',
    'release.total': 'Total length',
    'release.released': 'Released on',
    'release.about':
      'Instrumental lo-fi and chillout {kind} by Carlota Sounds, the project of Brazilian musician and producer Carlos Henrique. {tracks}. Listen on Spotify or the other platforms below.',
    'release.oneTrack': '1 track, {duration}',
    'release.manyTracks': '{n} tracks, {duration} in total',
    'release.all': 'All releases',
    'release.newer': 'Newer',
    'release.older': 'Older',
    'releases.lede': 'Every instrumental lo-fi and chillout single and EP, newest first.',
    'videos.lede': 'Latest clips and videos.',
    'videos.prev': 'Previous videos',
    'reels.title': 'Reels',
    'reels.lede': 'The latest reels on Instagram.',
    'reels.list': 'Reel list',
    'reels.prev': 'Previous reels',
    'reels.next': 'Next reels',
    'reels.watch': 'Watch on Instagram',
    'reels.follow': 'Follow on Instagram',
    'videos.next': 'Next videos',
    'videos.list': 'Video list',
    'videos.all': 'See the full playlist on YouTube',
    'video.watch': 'Watch',
    'release.video': 'Video',
    'release.videos': 'Videos',
    'about.body1':
      'Brazilian producer and artist, Carlota Sounds is the product of the author’s intimate expression. It is a job in which the deepest feelings are explored: from loneliness, euphoria to the widest reflections. The songs are based on the exploration of musical instruments, using the voices as support.',
    'about.body2': 'May the reflection of these be with you.',
    'about.photoAlt': 'Carlos Henrique, the musician behind Carlota Sounds',
    'gallery.title': 'Photos',
    'consent.label': 'Consent for Google Analytics',
    'consent.text':
      'We use Google Analytics to understand how the site is visited. It is only turned on if you accept.',
    'consent.accept': 'Accept',
    'consent.decline': 'Decline',
    'consent.manage': 'Cookie preferences',
    'notFound.title': 'Page not found',
    'notFound.body': 'The address may have changed. All the music is still here.',
    'notFound.home': 'Go to the home page',
    'gallery.list': 'Photo gallery',
    'gallery.prev': 'Previous photos',
    'gallery.next': 'Next photos',
    'lightbox.label': 'Enlarged photo',
    'lightbox.open': 'Enlarge photo',
    'lightbox.close': 'Close',
    'lightbox.prev': 'Previous photo',
    'lightbox.next': 'Next photo',
    'lightbox.of': 'of',
    'links.title': 'Links',
    'links.heading': 'Carlota Sounds: links to listen and follow',
    'links.description':
      'Listen to Carlota Sounds on Spotify, Apple Music, Deezer and YouTube, and follow along on Instagram.',
    'links.listen': 'Listen',
    'links.follow': 'Follow Carlota Sounds',
    'links.followOn': 'Follow on {name}',
    'links.latestVideo': 'Latest video',
    'links.site': 'Visit the website',
  },
} as const satisfies Record<Locale, Record<string, string>>

export type UIKey = keyof (typeof ui)['pt-br']

export function useTranslations(locale: Locale) {
  return (key: UIKey) => ui[locale][key] ?? ui[defaultLocale][key]
}

export function toLocale(value: string | undefined): Locale {
  return (locales as readonly string[]).includes(value ?? '') ? (value as Locale) : defaultLocale
}

/** Prefix a site path with the locale segment (default locale has none). No trailing slash. */
export function localizePath(path: string, locale: Locale) {
  const clean = path.startsWith('/') ? path : `/${path}`
  return locale === defaultLocale ? clean : `/${locale}${clean === '/' ? '' : clean}`
}

/** The same page in every locale, as absolute site paths. */
export type Alternates = Record<Locale, string>

/** Alternates for pages whose path is the same in both languages (/, /links). */
export function alternatesFor(path: string): Alternates {
  return { 'pt-br': localizePath(path, 'pt-br'), en: localizePath(path, 'en') }
}

/** Release pages use a translated segment: /musicas/<slug> and /en/music/<slug>. */
export function releasePath(slug: string, locale: Locale) {
  return locale === 'en' ? `/en/music/${slug}` : `/musicas/${slug}`
}

export function releaseAlternates(slug: string): Alternates {
  return { 'pt-br': releasePath(slug, 'pt-br'), en: releasePath(slug, 'en') }
}

export function formatDate(date: Date, locale: Locale) {
  return new Intl.DateTimeFormat(htmlLang[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(date)
}
