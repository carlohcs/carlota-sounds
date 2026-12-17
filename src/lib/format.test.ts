import { describe, expect, it } from 'vitest'
import { useTranslations } from '@/i18n/ui'
import { describeRelease, joinNames, lowerFirstWord, summarize } from './format'

const pt = useTranslations('pt-br')
const en = useTranslations('en')

describe('joinNames', () => {
  it('joins one, two and three names', () => {
    expect(joinNames(['Ana'], 'e')).toBe('Ana')
    expect(joinNames(['Ana', 'Bia'], 'e')).toBe('Ana e Bia')
    expect(joinNames(['Ana', 'Bia', 'Caio'], 'and')).toBe('Ana, Bia and Caio')
  })
})

describe('describeRelease', () => {
  it('uses the format for regular releases', () => {
    expect(describeRelease({ type: 'ep', isCover: false, featuring: [] }, pt)).toBe('EP')
    expect(describeRelease({ type: 'album', isCover: false, featuring: [] }, pt)).toBe('Álbum')
  })

  it('names guests in each language', () => {
    const release = { type: 'single', isCover: false, featuring: ['Nathany Mendonça'] } as const
    expect(describeRelease(release, pt)).toBe('Single com Nathany Mendonça')
    expect(describeRelease(release, en)).toBe('Single with Nathany Mendonça')
  })

  it('labels covers as covers', () => {
    expect(describeRelease({ type: 'single', isCover: true, featuring: ['José Williams Diniz'] }, en)).toBe(
      'Cover with José Williams Diniz',
    )
  })
})

describe('lowerFirstWord', () => {
  it('lowercases the format but keeps names and acronyms', () => {
    expect(lowerFirstWord('Cover with José Williams Diniz')).toBe('cover with José Williams Diniz')
    expect(lowerFirstWord('Single')).toBe('single')
    expect(lowerFirstWord('EP')).toBe('EP')
  })
})

describe('summarize', () => {
  it('keeps a short first paragraph as it is', () => {
    expect(summarize('Uma música sobre recomeços.\n\nGravada em casa.')).toBe('Uma música sobre recomeços.')
  })
  it('cuts a long paragraph at a word boundary', () => {
    const text = 'palavra '.repeat(40)
    const out = summarize(text)
    expect(out.length).toBeLessThanOrEqual(155)
    expect(out.endsWith('palavra…')).toBe(true)
  })
})
