import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  clearPlaylistCache,
  fetchPlaylistFromApi,
  getPlaylistVideos,
  parseYouTubeFeed,
  playlistFeedUrl,
} from './youtube'

// Trimmed copy of a real playlist feed: playlist order, not date order
const feed = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns:media="http://search.yahoo.com/mrss/" xmlns="http://www.w3.org/2005/Atom">
  <title>Videoclipes</title>
  <entry>
    <id>yt:video:Ujm2Z3rFjPY</id>
    <yt:videoId>Ujm2Z3rFjPY</yt:videoId>
    <title>Watermelon In Easter Hay - Cover</title>
    <published>2023-07-26T22:16:55+00:00</published>
  </entry>
  <entry>
    <yt:videoId>lnNW-rn3Cxc</yt:videoId>
    <title>An Impasse</title>
    <published>2022-03-31T12:46:59+00:00</published>
  </entry>
  <entry>
    <yt:videoId>vj6o9aldlFk</yt:videoId>
    <title>Runaway &amp; more</title>
    <published>2020-12-17T13:00:15+00:00</published>
  </entry>
  <entry>
    <yt:videoId>numericTitl</yt:videoId>
    <title>1979</title>
    <published>2024-01-02T00:42:05+00:00</published>
  </entry>
  <entry>
    <yt:videoId>broken</yt:videoId>
    <title>No valid id</title>
    <published>2025-01-01T00:00:00+00:00</published>
  </entry>
</feed>`

const okFetch = (body: string) => vi.fn(async () => new Response(body, { status: 200 })) as unknown as typeof fetch

afterEach(() => clearPlaylistCache())

describe('parseYouTubeFeed', () => {
  it('returns videos newest first, dropping invalid entries', () => {
    const videos = parseYouTubeFeed(feed)
    expect(videos.map((v) => v.id)).toEqual(['numericTitl', 'Ujm2Z3rFjPY', 'lnNW-rn3Cxc', 'vj6o9aldlFk'])
  })

  it('decodes entities and keeps numeric titles as text', () => {
    const videos = parseYouTubeFeed(feed)
    expect(videos.find((v) => v.id === 'vj6o9aldlFk')?.title).toBe('Runaway & more')
    expect(videos[0].title).toBe('1979')
  })

  it('handles a feed with a single entry or none', () => {
    const one = feed.replace(
      /<entry>[\s\S]*<\/entry>/,
      '<entry><yt:videoId>lnNW-rn3Cxc</yt:videoId><title>A</title><published>2022-03-31T12:46:59+00:00</published></entry>',
    )
    expect(parseYouTubeFeed(one)).toHaveLength(1)
    expect(parseYouTubeFeed('<feed><title>Empty</title></feed>')).toEqual([])
  })
})

describe('getPlaylistVideos', () => {
  it('requests the playlist feed and applies the limit', async () => {
    const fetcher = okFetch(feed)
    const videos = await getPlaylistVideos('PL123', { limit: 2, fetcher, apiKey: '' })
    expect(fetcher).toHaveBeenCalledWith(playlistFeedUrl('PL123'), expect.anything())
    expect(videos.map((v) => v.id)).toEqual(['numericTitl', 'Ujm2Z3rFjPY'])
  })

  it('fetches once per playlist, even with different limits', async () => {
    const fetcher = okFetch(feed)
    expect(await getPlaylistVideos('PL123', { fetcher, apiKey: '' })).toHaveLength(4)
    expect(await getPlaylistVideos('PL123', { limit: 1, fetcher, apiKey: '' })).toHaveLength(1)
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('returns an empty list instead of failing the build', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const notFound = vi.fn(async () => new Response('nope', { status: 404 })) as unknown as typeof fetch
    const offline = vi.fn(async () => {
      throw new TypeError('fetch failed')
    }) as unknown as typeof fetch

    expect(await getPlaylistVideos('PL404', { fetcher: notFound, apiKey: '' })).toEqual([])
    expect(await getPlaylistVideos('PLoff', { fetcher: offline, apiKey: '' })).toEqual([])
    expect(warn).toHaveBeenCalledTimes(2)
    warn.mockRestore()
  })
})

describe('YouTube Data API', () => {
  const item = (id: string, title: string, publishedAt?: string) => ({
    snippet: { title },
    contentDetails: { videoId: id, ...(publishedAt && { videoPublishedAt: publishedAt }) },
  })
  const pages: Record<string, unknown> = {
    first: {
      nextPageToken: 'p2',
      items: [item('lnNW-rn3Cxc', 'An Impasse', '2022-03-31T12:46:59Z'), item('privateVid1', 'Private video')],
    },
    p2: { items: [item('TM-GBjSvkqY', 'Little Wing - Jimi Hendrix', '2026-10-23T19:05:21Z')] },
  }
  const apiFetch = vi.fn(async (input: string | URL) => {
    const token = new URL(String(input)).searchParams.get('pageToken') ?? 'first'
    return Response.json(pages[token])
  }) as unknown as typeof fetch

  it('reads every page, skips videos without a publish date and sorts newest first', async () => {
    const videos = await fetchPlaylistFromApi('PLx', 'key', 1000, apiFetch)
    expect(videos.map((v) => v.id)).toEqual(['TM-GBjSvkqY', 'lnNW-rn3Cxc'])
    const firstUrl = new URL(String((apiFetch as unknown as ReturnType<typeof vi.fn>).mock.calls[0][0]))
    expect(firstUrl.searchParams.get('playlistId')).toBe('PLx')
    expect(firstUrl.searchParams.get('key')).toBe('key')
  })

  it('is used by getPlaylistVideos when a key is given', async () => {
    const videos = await getPlaylistVideos('PLapi', { apiKey: 'key', fetcher: apiFetch })
    expect(videos[0].title).toBe('Little Wing - Jimi Hendrix')
  })

  it('falls back to the RSS feed when the API fails', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const fetcher = vi.fn(async (input: string | URL) =>
      String(input).includes('googleapis')
        ? new Response('quota', { status: 403 })
        : new Response(feed, { status: 200 }),
    ) as unknown as typeof fetch
    const videos = await getPlaylistVideos('PLfallback', { apiKey: 'key', fetcher })
    expect(videos.map((v) => v.id)).toContain('lnNW-rn3Cxc')
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('falling back to RSS'))
    warn.mockRestore()
  })
})
