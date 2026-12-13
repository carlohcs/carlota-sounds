export type ReleaseLinks = {
  spotify: string
  appleMusic?: string
  deezer?: string
  youtube?: string
}

export type PlatformLink = { id: 'spotify' | 'appleMusic' | 'deezer' | 'youtube'; name: string; url: string }

const SPOTIFY_ALBUM = /^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?album\/([A-Za-z0-9]{22})/

/** Album ID from an open.spotify.com album URL (with or without intl-xx and query string). */
export function spotifyAlbumId(url: string): string {
  const match = SPOTIFY_ALBUM.exec(url)
  if (!match) throw new Error(`Not a Spotify album URL: ${url}`)
  return match[1]
}

/** URL of Spotify's embeddable player for an album. Loaded only after a click (facade). */
export function spotifyEmbedUrl(url: string): string {
  return `https://open.spotify.com/embed/album/${spotifyAlbumId(url)}?utm_source=carlota-sounds.art&theme=0`
}

export function youtubeWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`
}

/** Links of a release in display order, skipping platforms it is not on. */
export function releasePlatformLinks(links: ReleaseLinks): PlatformLink[] {
  const all: (PlatformLink | null)[] = [
    { id: 'spotify', name: 'Spotify', url: links.spotify },
    links.appleMusic ? { id: 'appleMusic', name: 'Apple Music', url: links.appleMusic } : null,
    links.deezer ? { id: 'deezer', name: 'Deezer', url: links.deezer } : null,
    links.youtube ? { id: 'youtube', name: 'YouTube', url: youtubeWatchUrl(links.youtube) } : null,
  ]
  return all.filter((l): l is PlatformLink => l !== null)
}

/** Sum of "m:ss" durations, returned as "m:ss". */
export function totalDuration(durations: string[]): string {
  const seconds = durations.reduce((acc, d) => {
    const [m, s] = d.split(':').map(Number)
    return acc + m * 60 + s
  }, 0)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
