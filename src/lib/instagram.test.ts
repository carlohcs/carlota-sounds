import { describe, expect, it, vi } from 'vitest'
import { beholdFeedUrl, fetchReelsFromBehold, getReels, isReelUrl, shortCaption } from './instagram'

describe('isReelUrl', () => {
  it('accepts reel and post links, with or without the username', () => {
    expect(isReelUrl('https://www.instagram.com/reel/C1a2B3c4D5e/')).toBe(true)
    expect(isReelUrl('https://www.instagram.com/carlota.sounds/reel/C1a2B3c4D5e/')).toBe(true)
    expect(isReelUrl('https://www.instagram.com/p/C1a2B3c4D5e/')).toBe(true)
    expect(isReelUrl('https://www.instagram.com/carlota.sounds/')).toBe(false)
  })
})

describe('shortCaption', () => {
  it('keeps the first line, drops hashtags and trims long text', () => {
    expect(shortCaption('Night walk 🌙 #lofi #chill\nmore text')).toBe('Night walk 🌙')
    expect(shortCaption('a'.repeat(100), 10)).toBe(`${'a'.repeat(9)}…`)
    expect(shortCaption('')).toBe('')
  })
})

const feedFetch = (posts: unknown[]) =>
  vi.fn(async () => Response.json({ username: 'carlota.sounds', posts })) as unknown as typeof fetch

describe('fetchReelsFromBehold', () => {
  it('reads the feed URL and keeps only reels, newest first, with Behold posters', async () => {
    const fetcher = feedFetch([
      { mediaType: 'IMAGE', permalink: 'https://www.instagram.com/p/aaa/', timestamp: '2026-12-01T00:00:00Z' },
      {
        mediaType: 'VIDEO',
        isReel: false,
        permalink: 'https://www.instagram.com/p/vid/',
        timestamp: '2026-12-02T00:00:00Z',
      },
      {
        mediaType: 'VIDEO',
        isReel: true,
        caption: 'Older #lofi',
        prunedCaption: 'Older',
        permalink: 'https://www.instagram.com/reel/old/',
        thumbnailUrl: 'https://scontent/old.jpg',
        sizes: { medium: { mediaUrl: 'https://behold.pictures/old-700.webp' } },
        timestamp: '2026-10-01T00:00:00Z',
      },
      {
        mediaType: 'VIDEO',
        isReel: true,
        caption: 'Newer',
        permalink: 'https://www.instagram.com/reel/new/',
        thumbnailUrl: 'https://scontent/new.jpg',
        timestamp: '2026-11-01T00:00:00Z',
      },
    ])
    const reels = await fetchReelsFromBehold('FEED123', 10, fetcher)
    expect(fetcher).toHaveBeenCalledWith(beholdFeedUrl('FEED123'), expect.anything())
    expect(reels.map((r) => r.caption)).toEqual(['Newer', 'Older'])
    expect(reels[1].thumbnail).toBe('https://behold.pictures/old-700.webp')
    expect(reels[0].thumbnail).toBe('https://scontent/new.jpg')
  })
})

describe('getReels', () => {
  const manual = [
    { url: 'https://www.instagram.com/reel/manual1/', caption: 'Manual one' },
    { url: 'not a reel', caption: 'ignored' },
  ]

  it('uses the manual list when there is no feed', async () => {
    expect((await getReels(manual, { feedId: '' })).map((r) => r.caption)).toEqual(['Manual one'])
  })

  it('falls back to the manual list when the feed fails', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const failing = vi.fn(async () => new Response('not found', { status: 404 })) as unknown as typeof fetch
    expect((await getReels(manual, { feedId: 'bad', fetcher: failing })).map((r) => r.url)).toEqual([
      'https://www.instagram.com/reel/manual1/',
    ])
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })

  it('returns nothing when there is neither a feed nor a list', async () => {
    expect(await getReels([], { feedId: '' })).toEqual([])
  })
})
