import { describe, expect, it } from 'vitest'
import { releasePlatformLinks, spotifyAlbumId, spotifyEmbedUrl, totalDuration } from './platforms'

describe('spotifyAlbumId', () => {
  it('reads the ID from a plain album URL', () => {
    expect(spotifyAlbumId('https://open.spotify.com/album/2cXtFQsbYzIMp8FWmkPUQA')).toBe('2cXtFQsbYzIMp8FWmkPUQA')
  })

  it('accepts localized URLs with a share query string', () => {
    expect(spotifyAlbumId('https://open.spotify.com/intl-pt/album/4MK23pZdUZt3Tji8dErKrn?si=68cf94ef7b594891')).toBe(
      '4MK23pZdUZt3Tji8dErKrn',
    )
  })

  it('rejects track and artist URLs', () => {
    expect(() => spotifyAlbumId('https://open.spotify.com/track/1nlV4wI9AsDDQVNSUWYCk8')).toThrow(/album URL/)
    expect(() => spotifyAlbumId('https://open.spotify.com/artist/4Kv6CaJSSTkaD9QHgjvrIn')).toThrow(/album URL/)
  })
})

describe('spotifyEmbedUrl', () => {
  it('points to the album embed player', () => {
    expect(spotifyEmbedUrl('https://open.spotify.com/album/2cXtFQsbYzIMp8FWmkPUQA')).toMatch(
      /^https:\/\/open\.spotify\.com\/embed\/album\/2cXtFQsbYzIMp8FWmkPUQA\?/,
    )
  })
})

describe('releasePlatformLinks', () => {
  it('keeps Spotify first and skips missing platforms', () => {
    const links = releasePlatformLinks({
      spotify: 'https://open.spotify.com/album/6KY1uNCzyh336AQ3KMTDgx',
      deezer: 'https://www.deezer.com/album/307962527',
      youtube: 'rqFShiMqO9U',
    })
    expect(links.map((l) => l.id)).toEqual(['spotify', 'deezer', 'youtube'])
    expect(links.at(-1)?.url).toBe('https://www.youtube.com/watch?v=rqFShiMqO9U')
  })
})

describe('totalDuration', () => {
  it('sums m:ss values across minutes', () => {
    expect(totalDuration(['1:30', '1:24', '1:00', '1:54'])).toBe('5:48')
  })

  it('pads seconds', () => {
    expect(totalDuration(['0:30', '0:35'])).toBe('1:05')
  })
})
