/**
 * schema.org data (JSON-LD) for search engines: the artist on the home page and each release
 * on its own page. Kept as plain functions of plain data so it can be unit-tested.
 */
type Release = {
  title: string
  date: Date
  type: 'single' | 'ep' | 'album'
  featuring: readonly string[]
  tracks: readonly { title: string; duration: string }[]
  links: { spotify: string; appleMusic?: string; deezer?: string; youtube?: string }
}

type Artist = { name: string; url: string; image: string; description: string; sameAs: string[] }

type ArtistExtras = {
  /** Person behind the project */
  member?: string
  genre?: string[]
  foundingLocation?: string
  /** Releases as { name, url } for the album list */
  albums?: { name: string; url: string }[]
  inLanguage?: string
}

/** "4:26" -> "PT4M26S" (ISO 8601 duration) */
export function isoDuration(duration: string): string {
  const [m, s] = duration.split(':').map(Number)
  return `PT${m}M${s}S`
}

const releaseType = { single: 'SingleRelease', ep: 'EPRelease', album: 'AlbumRelease' } as const

export function artistJsonLd(artist: Artist, extras: ArtistExtras = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    '@id': `${artist.url}/#artist`,
    name: artist.name,
    url: artist.url,
    image: artist.image,
    description: artist.description,
    sameAs: artist.sameAs,
    ...(extras.genre && { genre: extras.genre }),
    ...(extras.foundingLocation && {
      foundingLocation: { '@type': 'Place', name: extras.foundingLocation },
    }),
    ...(extras.member && { member: { '@type': 'Person', name: extras.member } }),
    ...(extras.albums?.length && {
      album: extras.albums.map((a) => ({ '@type': 'MusicAlbum', name: a.name, url: a.url })),
    }),
  }
}

/** The site itself, so search engines tie the domain and its languages to the artist. */
export function websiteJsonLd(opts: { url: string; name: string; inLanguage: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${opts.url}/#website`,
    url: opts.url,
    name: opts.name,
    inLanguage: opts.inLanguage,
    publisher: { '@id': `${opts.url}/#artist` },
  }
}

/** Home > Release breadcrumb, shown by Google instead of the raw URL. */
export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function releaseJsonLd(
  release: Release,
  opts: { url: string; image: string; artist: Artist; inLanguage: string },
) {
  const { title, date, type, featuring, tracks, links } = release
  const byArtist = { '@type': 'MusicGroup', '@id': `${opts.artist.url}/#artist`, name: opts.artist.name }
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicAlbum',
    name: title,
    url: opts.url,
    image: opts.image,
    inLanguage: opts.inLanguage,
    datePublished: date.toISOString().slice(0, 10),
    albumReleaseType: `https://schema.org/${releaseType[type]}`,
    byArtist,
    ...(featuring.length && {
      contributor: featuring.map((name) => ({ '@type': 'Person', name })),
    }),
    numTracks: tracks.length,
    track: {
      '@type': 'ItemList',
      numberOfItems: tracks.length,
      itemListElement: tracks.map((track, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'MusicRecording', name: track.title, duration: isoDuration(track.duration), byArtist },
      })),
    },
    sameAs: [links.spotify, links.appleMusic, links.deezer].filter(Boolean),
  }
}

/** Serialise for a <script type="application/ld+json">, so no "</script>" can break out of it. */
export function toJsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
