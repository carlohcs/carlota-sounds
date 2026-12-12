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
 * Latest videos of a playlist (YouTube feeds carry up to 15), read at build time. Never throws:
 * if YouTube is down or the feed is invalid the build goes on with an empty list and the videos
 * section is hidden. The whole feed is cached per playlist, so every page and every `limit`
 * shares one request.
 */
export async function getPlaylistVideos(
  playlistId: string,
  { limit = 15, timeoutMs = 8000, fetcher = fetch }: Options = {},
): Promise<Video[]> {
  if (!cache.has(playlistId)) {
    cache.set(playlistId, loadPlaylist(playlistId, timeoutMs, fetcher))
  }
  return (await cache.get(playlistId)!).slice(0, limit)
}

async function loadPlaylist(playlistId: string, timeoutMs: number, fetcher: typeof fetch) {
  try {
    const response = await fetcher(playlistFeedUrl(playlistId), { signal: AbortSignal.timeout(timeoutMs) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return parseYouTubeFeed(await response.text())
  } catch (error) {
    console.warn(`[youtube] Could not load playlist ${playlistId}, hiding videos: ${(error as Error).message}`)
    return []
  }
}

/** Only for tests */
export function clearPlaylistCache() {
  cache.clear()
}
