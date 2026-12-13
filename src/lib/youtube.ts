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
  /**
   * YouTube Data API v3 key. With it the whole playlist is read (any size, any order) and the
   * newest videos come first by publish date. Without it, or if the API fails, the RSS feed is
   * used, which only lists the first 15 videos in playlist order.
   */
  apiKey?: string
}

const cache = new Map<string, Promise<Video[]>>()

/**
 * Latest videos of a playlist, read at build time. Never throws: if YouTube is down the build
 * goes on with an empty list and the videos section is hidden. The whole playlist is cached per
 * playlist, so every page and every `limit` shares one request.
 */
export async function getPlaylistVideos(
  playlistId: string,
  { limit = 15, timeoutMs = 8000, fetcher = fetch, apiKey = import.meta.env.YOUTUBE_API_KEY }: Options = {},
): Promise<Video[]> {
  if (!cache.has(playlistId)) {
    cache.set(playlistId, loadPlaylist(playlistId, timeoutMs, fetcher, apiKey))
  }
  return (await cache.get(playlistId)!).slice(0, limit)
}

async function loadPlaylist(playlistId: string, timeoutMs: number, fetcher: typeof fetch, apiKey?: string) {
  if (apiKey) {
    try {
      return await fetchPlaylistFromApi(playlistId, apiKey, timeoutMs, fetcher)
    } catch (error) {
      console.warn(`[youtube] Data API failed for ${playlistId}, falling back to RSS: ${(error as Error).message}`)
    }
  }
  try {
    const response = await fetcher(playlistFeedUrl(playlistId), { signal: AbortSignal.timeout(timeoutMs) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return parseYouTubeFeed(await response.text())
  } catch (error) {
    console.warn(`[youtube] Could not load playlist ${playlistId}, hiding videos: ${(error as Error).message}`)
    return []
  }
}

type ApiPage = {
  nextPageToken?: string
  items?: {
    snippet?: { title?: string }
    contentDetails?: { videoId?: string; videoPublishedAt?: string }
  }[]
}

/**
 * Every item of a playlist through the YouTube Data API v3 (50 per request, ~1 quota unit each),
 * newest first by the video's publish date. Private and deleted videos (no publish date) are skipped.
 */
export async function fetchPlaylistFromApi(
  playlistId: string,
  apiKey: string,
  timeoutMs = 8000,
  fetcher: typeof fetch = fetch,
): Promise<Video[]> {
  const videos: Video[] = []
  let pageToken: string | undefined
  for (let page = 0; page < 20; page++) {
    const url = new URL('https://www.googleapis.com/youtube/v3/playlistItems')
    url.search = new URLSearchParams({
      part: 'snippet,contentDetails',
      maxResults: '50',
      playlistId,
      key: apiKey,
      ...(pageToken && { pageToken }),
    }).toString()
    const response = await fetcher(url, { signal: AbortSignal.timeout(timeoutMs) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const data = (await response.json()) as ApiPage
    for (const item of data.items ?? []) {
      const id = item.contentDetails?.videoId ?? ''
      const published = new Date(item.contentDetails?.videoPublishedAt ?? '')
      const title = (item.snippet?.title ?? '').trim()
      if (VIDEO_ID.test(id) && title && !Number.isNaN(published.getTime())) videos.push({ id, title, published })
    }
    pageToken = data.nextPageToken
    if (!pageToken) break
  }
  return videos.sort((a, b) => b.published.getTime() - a.published.getTime())
}

/** Only for tests */
export function clearPlaylistCache() {
  cache.clear()
}
