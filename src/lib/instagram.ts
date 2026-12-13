import type { ImageMetadata } from 'astro'

export type Reel = {
  /** Link to the reel on Instagram */
  url: string
  caption: string
  /** Poster image: a remote URL (API) or a local asset (manual list) */
  thumbnail?: string | ImageMetadata
  published?: Date
}

/** A reel written by hand in src/data/reels.ts */
export type ManualReel = { url: string; caption?: string; thumbnail?: ImageMetadata; date?: string }

const REEL_URL = /^https:\/\/www\.instagram\.com\/(?:[\w.]+\/)?(?:reel|p)\/[\w-]+\/?/

export function isReelUrl(url: string): boolean {
  return REEL_URL.test(url)
}

/** First line of a caption, without hashtags, trimmed to `max` characters. */
export function shortCaption(caption: string, max = 80): string {
  const line = (caption.split('\n').find((l) => l.trim()) ?? '').replace(/#[\p{L}\p{N}_]+/gu, '').trim()
  return line.length > max ? `${line.slice(0, max - 1).trimEnd()}…` : line
}

type ApiItem = {
  caption?: string
  media_type?: string
  media_product_type?: string
  thumbnail_url?: string
  permalink?: string
  timestamp?: string
}

/**
 * Latest reels through the Instagram API (Instagram Login, professional account), newest first.
 * Needs a long-lived access token. Throws on HTTP errors so the caller can fall back.
 */
export async function fetchReelsFromApi(token: string, limit: number, fetcher: typeof fetch = fetch): Promise<Reel[]> {
  const url = new URL('https://graph.instagram.com/me/media')
  url.search = new URLSearchParams({
    fields: 'caption,media_type,media_product_type,thumbnail_url,permalink,timestamp',
    limit: '50',
    access_token: token,
  }).toString()
  const response = await fetcher(url, { signal: AbortSignal.timeout(8000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const data = (await response.json()) as { data?: ApiItem[] }
  return (data.data ?? [])
    .filter((item) => item.media_product_type === 'REELS' || item.media_type === 'VIDEO')
    .filter((item) => item.permalink && isReelUrl(item.permalink))
    .map((item) => ({
      url: item.permalink!,
      caption: shortCaption(item.caption ?? ''),
      thumbnail: item.thumbnail_url,
      published: item.timestamp ? new Date(item.timestamp) : undefined,
    }))
    .sort((a, b) => (b.published?.getTime() ?? 0) - (a.published?.getTime() ?? 0))
    .slice(0, limit)
}

/**
 * Reels for the home page. Uses the API when INSTAGRAM_ACCESS_TOKEN is set, otherwise the manual
 * list. Never throws: on API errors it falls back to the manual list (or nothing).
 */
export async function getReels(
  manual: ManualReel[],
  { limit = 12, token = import.meta.env.INSTAGRAM_ACCESS_TOKEN, fetcher = fetch } = {},
): Promise<Reel[]> {
  if (token) {
    try {
      const reels = await fetchReelsFromApi(token, limit, fetcher)
      if (reels.length) return reels
    } catch (error) {
      console.warn(`[instagram] API failed, using the manual list: ${(error as Error).message}`)
    }
  }
  return manual
    .filter((reel) => isReelUrl(reel.url))
    .map((reel) => ({
      url: reel.url,
      caption: shortCaption(reel.caption ?? ''),
      thumbnail: reel.thumbnail,
      published: reel.date ? new Date(reel.date) : undefined,
    }))
    .slice(0, limit)
}
