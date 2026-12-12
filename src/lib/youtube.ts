import { XMLParser } from 'fast-xml-parser'

export type Video = {
  id: string
  title: string
  published: Date
}

const VIDEO_ID = /^[\w-]{11}$/

export function playlistFeedUrl(playlistId: string) {
  return `https://www.youtube.com/feeds/videos.xml?playlist_id=${encodeURIComponent(playlistId)}`
}

/**
 * Parse a YouTube Atom feed. Playlist feeds come in playlist order, so the result is
 * sorted by publish date, newest first. Malformed entries are dropped.
 */
export function parseYouTubeFeed(xml: string): Video[] {
  const parser = new XMLParser({
    ignoreAttributes: true,
    parseTagValue: false, // keep titles like "1979" as strings
    isArray: (name) => name === 'entry',
  })
  const entries: Record<string, unknown>[] = parser.parse(xml)?.feed?.entry ?? []

  return entries
    .map((entry) => ({
      id: String(entry['yt:videoId'] ?? ''),
      title: String(entry.title ?? '').trim(),
      published: new Date(String(entry.published ?? '')),
    }))
    .filter((v) => VIDEO_ID.test(v.id) && v.title && !Number.isNaN(v.published.getTime()))
    .sort((a, b) => b.published.getTime() - a.published.getTime())
}

type Options = {
  limit?: number
  timeoutMs?: number
  fetcher?: typeof fetch
}

const cache = new Map<string, Promise<Video[]>>()

/**
 * Latest videos of a playlist, read at build time. Never throws: if YouTube is down or the
 * feed is invalid the build goes on with an empty list and the videos section is hidden.
 * Results are cached per playlist so the pt-BR and en pages share one request.
 */
export function getPlaylistVideos(playlistId: string, { limit = 6, timeoutMs = 8000, fetcher = fetch }: Options = {}) {
  const key = `${playlistId}:${limit}`
  if (!cache.has(key)) {
    cache.set(key, loadPlaylist(playlistId, limit, timeoutMs, fetcher))
  }
  return cache.get(key)!
}

async function loadPlaylist(playlistId: string, limit: number, timeoutMs: number, fetcher: typeof fetch) {
  try {
    const response = await fetcher(playlistFeedUrl(playlistId), { signal: AbortSignal.timeout(timeoutMs) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return parseYouTubeFeed(await response.text()).slice(0, limit)
  } catch (error) {
    console.warn(`[youtube] Could not load playlist ${playlistId}, hiding videos: ${(error as Error).message}`)
    return []
  }
}

/** Only for tests */
export function clearPlaylistCache() {
  cache.clear()
}
