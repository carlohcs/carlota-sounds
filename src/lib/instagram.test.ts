import { describe, expect, it, vi } from 'vitest'
import { fetchReelsFromApi, getReels, isReelUrl, shortCaption } from './instagram'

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

const apiFetch = (items: unknown[]) => vi.fn(async () => Response.json({ data: items })) as unknown as typeof fetch

describe('fetchReelsFromApi', () => {
  it('keeps only reels, newest first', async () => {
    const reels = await fetchReelsFromApi(
      'token',
      10,
      apiFetch([
        { media_type: 'IMAGE', permalink: 'https://www.instagram.com/p/aaa/', timestamp: '2026-12-01T00:00:00Z' },
        {
          media_type: 'VIDEO',
          media_product_type: 'REELS',
          caption: 'Older #lofi',
          permalink: 'https://www.instagram.com/reel/old/',
          thumbnail_url: 'https://cdn/old.jpg',
          timestamp: '2026-10-01T00:00:00Z',
        },
        {
          media_type: 'VIDEO',
          media_product_type: 'REELS',
          caption: 'Newer',
          permalink: 'https://www.instagram.com/reel/new/',
          timestamp: '2026-11-01T00:00:00Z',
        },
      ]),
    )
    expect(reels.map((r) => r.caption)).toEqual(['Newer', 'Older'])
    expect(reels[1].thumbnail).toBe('https://cdn/old.jpg')
  })
})

describe('getReels', () => {
  const manual = [
    { url: 'https://www.instagram.com/reel/manual1/', caption: 'Manual one' },
    { url: 'not a reel', caption: 'ignored' },
  ]

  it('uses the manual list when there is no token', async () => {
    expect((await getReels(manual, { token: '' })).map((r) => r.caption)).toEqual(['Manual one'])
  })

  it('falls back to the manual list when the API fails', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const failing = vi.fn(async () => new Response('expired', { status: 400 })) as unknown as typeof fetch
    expect((await getReels(manual, { token: 'bad', fetcher: failing })).map((r) => r.url)).toEqual([
      'https://www.instagram.com/reel/manual1/',
    ])
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })

  it('returns nothing when there is neither a token nor a list', async () => {
    expect(await getReels([], { token: '' })).toEqual([])
  })
})
