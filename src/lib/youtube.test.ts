import { afterEach, describe, expect, it, vi } from 'vitest'
import { clearPlaylistCache, getPlaylistVideos, parseYouTubeFeed, playlistFeedUrl } from './youtube'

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
    const videos = await getPlaylistVideos('PL123', { limit: 2, fetcher })
    expect(fetcher).toHaveBeenCalledWith(playlistFeedUrl('PL123'), expect.anything())
    expect(videos.map((v) => v.id)).toEqual(['numericTitl', 'Ujm2Z3rFjPY'])
  })

  it('fetches once per playlist, even with different limits', async () => {
    const fetcher = okFetch(feed)
    expect(await getPlaylistVideos('PL123', { fetcher })).toHaveLength(4)
    expect(await getPlaylistVideos('PL123', { limit: 1, fetcher })).toHaveLength(1)
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('returns an empty list instead of failing the build', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const notFound = vi.fn(async () => new Response('nope', { status: 404 })) as unknown as typeof fetch
    const offline = vi.fn(async () => {
      throw new TypeError('fetch failed')
    }) as unknown as typeof fetch

    expect(await getPlaylistVideos('PL404', { fetcher: notFound })).toEqual([])
    expect(await getPlaylistVideos('PLoff', { fetcher: offline })).toEqual([])
    expect(warn).toHaveBeenCalledTimes(2)
    warn.mockRestore()
  })
})
