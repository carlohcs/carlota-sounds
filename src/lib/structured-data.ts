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

/** "4:26" -> "PT4M26S" (ISO 8601 duration) */
export function isoDuration(duration: string): string {
  const [m, s] = duration.split(':').map(Number)
  return `PT${m}M${s}S`
}

const releaseType = { single: 'SingleRelease', ep: 'EPRelease', album: 'AlbumRelease' } as const

export function artistJsonLd(artist: Artist) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    '@id': `${artist.url}/#artist`,
    name: artist.name,
    url: artist.url,
    image: artist.image,
    description: artist.description,
    sameAs: artist.sameAs,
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
