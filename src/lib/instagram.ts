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

type BeholdPost = {
  permalink?: string
  mediaType?: string
  isReel?: boolean
  caption?: string
  prunedCaption?: string
  timestamp?: string
  thumbnailUrl?: string
  sizes?: Record<'small' | 'medium' | 'large' | 'full', { mediaUrl?: string } | undefined>
}

export function beholdFeedUrl(feedId: string) {
  return `https://feeds.behold.so/${encodeURIComponent(feedId)}`
}

/**
 * Latest reels from a Behold.so JSON feed (behold.so connects to Instagram with the official
 * API, no Meta app or token needed on our side). Reels come as VIDEO posts with isReel: true.
 * Posters use Behold's optimized WebP copies. Throws on HTTP errors so the caller can fall back.
 */
export async function fetchReelsFromBehold(
  feedId: string,
  limit: number,
  fetcher: typeof fetch = fetch,
): Promise<Reel[]> {
  const response = await fetcher(beholdFeedUrl(feedId), { signal: AbortSignal.timeout(8000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const data = (await response.json()) as { posts?: BeholdPost[] }
  return (data.posts ?? [])
    .filter((post) => post.mediaType === 'VIDEO' && post.isReel !== false)
    .filter((post) => post.permalink && isReelUrl(post.permalink))
    .map((post) => ({
      url: post.permalink!,
      caption: shortCaption(post.prunedCaption ?? post.caption ?? ''),
      thumbnail: post.sizes?.medium?.mediaUrl ?? post.sizes?.small?.mediaUrl ?? post.thumbnailUrl,
      published: post.timestamp ? new Date(post.timestamp) : undefined,
    }))
    .sort((a, b) => (b.published?.getTime() ?? 0) - (a.published?.getTime() ?? 0))
    .slice(0, limit)
}

/**
 * Reels for the home page: the Behold feed when BEHOLD_FEED_ID is set, otherwise the manual
 * list. Never throws: on feed errors (or an empty feed) it falls back to the manual list.
 */
export async function getReels(
  manual: ManualReel[],
  { limit = 12, feedId = import.meta.env.BEHOLD_FEED_ID, fetcher = fetch } = {},
): Promise<Reel[]> {
  if (feedId) {
    try {
      const reels = await fetchReelsFromBehold(feedId, limit, fetcher)
      if (reels.length) return reels
    } catch (error) {
      console.warn(`[instagram] Behold feed failed, using the manual list: ${(error as Error).message}`)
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
