import { describe, expect, it } from 'vitest'
import { normalizeTitle, releaseVideos } from './release-videos'
import type { Video } from './youtube'

const video = (id: string, title: string): Video => ({ id, title, published: new Date('2024-01-01') })

describe('normalizeTitle', () => {
  it('drops accents, case, punctuation and video suffixes', () => {
    expect(normalizeTitle('Stay home, stay safe - feat Nathany Mendonça')).toBe('stay home stay safe')
    expect(normalizeTitle('Stay Home, Stay Safe')).toBe('stay home stay safe')
    expect(normalizeTitle('Restos do Que Não Aconteceu')).toBe('restos do que nao aconteceu')
    expect(normalizeTitle('Greensleeves - Cover -  feat. Williams Diniz')).toBe('greensleeves')
    expect(normalizeTitle('Passos de um solitário - Composição autoral')).toBe('passos de um solitario')
    expect(normalizeTitle('Ethereal (Official Video)')).toBe('ethereal')
    expect(normalizeTitle('Runaway · Sarcastic Sounds')).toBe('runaway')
  })

  it('keeps question marks and apostrophes from creating mismatches', () => {
    expect(normalizeTitle('Can I Sleep?')).toBe(normalizeTitle('Can I sleep'))
    expect(normalizeTitle("I've Always Been Here")).toBe('i ve always been here')
  })
})

describe('releaseVideos', () => {
  const feed = [
    video('lnNW-rn3Cxc', 'An Impasse'),
    video('MiWYjM5_nMM', 'A New Time'),
    video('Ujm2Z3rFjPY', 'Watermelon In Easter Hay - Cover'),
    video('newClip0001', 'Penumbra - Official video'),
  ]

  it('uses the IDs written in the catalog first, without consulting the feed', () => {
    const release = { title: 'A New Time', links: { youtube: 'override001' }, tracks: [{ title: 'A New Time' }] }
    expect(releaseVideos(release, feed)).toEqual([{ id: 'override001', title: 'A New Time' }])
  })

  it('lists per-track videos of multi-track releases', () => {
    const release = {
      title: 'Propósitos Inacabados',
      links: {},
      tracks: [
        { title: 'Esperança', youtube: 'F1tYErp5ZQM' },
        { title: 'Passos de um Solitário', youtube: 'stF9WnH3vts' },
      ],
    }
    expect(releaseVideos(release, feed).map((v) => v.title)).toEqual(['Esperança', 'Passos de um Solitário'])
  })

  it('matches new uploads in the feed by release or track title', () => {
    expect(releaseVideos({ title: 'An Impasse', links: {}, tracks: [{ title: 'An Impasse' }] }, feed)).toEqual([
      { id: 'lnNW-rn3Cxc', title: 'An Impasse' },
    ])
    const ep = { title: 'Can I Sleep?', links: {}, tracks: [{ title: 'Drops of Sleep' }, { title: 'Penumbra' }] }
    expect(releaseVideos(ep, feed)).toEqual([{ id: 'newClip0001', title: 'Penumbra' }])
  })

  it('returns nothing when no title matches', () => {
    expect(releaseVideos({ title: 'Epifania', links: {}, tracks: [{ title: 'Epifania' }] }, feed)).toEqual([])
  })
})
