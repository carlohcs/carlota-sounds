import { describe, expect, it } from 'vitest'
import {
  artistJsonLd,
  breadcrumbJsonLd,
  isoDuration,
  releaseJsonLd,
  toJsonLdScript,
  websiteJsonLd,
} from './structured-data'

const artist = {
  name: 'Carlota Sounds',
  url: 'https://carlota-sounds.art',
  image: 'https://carlota-sounds.art/og/default.jpg',
  description: 'Instrumental project',
  sameAs: ['https://open.spotify.com/artist/4Kv6CaJSSTkaD9QHgjvrIn'],
}

describe('isoDuration', () => {
  it('converts m:ss to ISO 8601', () => {
    expect(isoDuration('4:26')).toBe('PT4M26S')
    expect(isoDuration('1:00')).toBe('PT1M0S')
  })
})

describe('artistJsonLd', () => {
  it('describes the artist as a MusicGroup with a stable @id', () => {
    const data = artistJsonLd(artist)
    expect(data['@type']).toBe('MusicGroup')
    expect(data['@id']).toBe('https://carlota-sounds.art/#artist')
    expect(data.sameAs).toContain('https://open.spotify.com/artist/4Kv6CaJSSTkaD9QHgjvrIn')
  })
})

describe('releaseJsonLd', () => {
  const ep = {
    title: 'Can I Sleep?',
    date: new Date('2023-04-13'),
    type: 'ep' as const,
    featuring: [],
    tracks: [
      { title: 'Drops of Sleep', duration: '1:30' },
      { title: 'Night Walk', duration: '1:24' },
    ],
    links: {
      spotify: 'https://open.spotify.com/album/1XBGRYe9XCE8V5AtIJfGue',
      deezer: 'https://www.deezer.com/album/424355347',
    },
  }
  const data = releaseJsonLd(ep, {
    url: 'https://carlota-sounds.art/musicas/can-i-sleep',
    image: 'https://carlota-sounds.art/_astro/can-i-sleep.jpg',
    artist,
    inLanguage: 'pt-BR',
  })

  it('maps the release type and date', () => {
    expect(data.albumReleaseType).toBe('https://schema.org/EPRelease')
    expect(data.datePublished).toBe('2023-04-13')
    expect(data.numTracks).toBe(2)
  })

  it('lists tracks in order with ISO durations and links back to the artist', () => {
    const items = data.track.itemListElement
    expect(items.map((i) => [i.position, i.item.name, i.item.duration])).toEqual([
      [1, 'Drops of Sleep', 'PT1M30S'],
      [2, 'Night Walk', 'PT1M24S'],
    ])
    expect(data.byArtist['@id']).toBe('https://carlota-sounds.art/#artist')
  })

  it('only lists platforms the release is on and omits empty contributors', () => {
    expect(data.sameAs).toEqual([ep.links.spotify, ep.links.deezer])
    expect('contributor' in data).toBe(false)
  })

  it('names guests as contributors', () => {
    const single = { ...ep, type: 'single' as const, featuring: ['Nathany Mendonça'] }
    const withGuest = releaseJsonLd(single, { url: 'u', image: 'i', artist, inLanguage: 'en' })
    expect(withGuest.contributor).toEqual([{ '@type': 'Person', name: 'Nathany Mendonça' }])
  })
})

describe('toJsonLdScript', () => {
  it('escapes "<" so the JSON cannot close the script tag', () => {
    expect(toJsonLdScript({ name: '</script><script>alert(1)' })).not.toContain('</script>')
  })
})

describe('artist extras, website and breadcrumbs', () => {
  it('adds genre, origin, member and albums to the artist', () => {
    const data = artistJsonLd(artist, {
      genre: ['Instrumental'],
      foundingLocation: 'Brasil',
      member: 'Carlos Henrique',
      albums: [{ name: 'Ethereal', url: 'https://carlota-sounds.art/musicas/ethereal' }],
    })
    expect(data.genre).toEqual(['Instrumental'])
    expect(data.foundingLocation).toEqual({ '@type': 'Place', name: 'Brasil' })
    expect(data.member).toEqual({ '@type': 'Person', name: 'Carlos Henrique' })
    expect(data.album?.[0]).toEqual({
      '@type': 'MusicAlbum',
      name: 'Ethereal',
      url: 'https://carlota-sounds.art/musicas/ethereal',
    })
  })

  it('links the website to the artist and numbers breadcrumb items', () => {
    expect(
      websiteJsonLd({ url: 'https://carlota-sounds.art', name: 'Carlota Sounds', inLanguage: ['pt-BR'] }).publisher,
    ).toEqual({
      '@id': 'https://carlota-sounds.art/#artist',
    })
    const crumbs = breadcrumbJsonLd([
      { name: 'Início', url: 'https://carlota-sounds.art/' },
      { name: 'Ethereal', url: 'https://carlota-sounds.art/musicas/ethereal' },
    ])
    expect(crumbs.itemListElement.map((i) => [i.position, i.name])).toEqual([
      [1, 'Início'],
      [2, 'Ethereal'],
    ])
  })
})
