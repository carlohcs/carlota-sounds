import { describe, expect, it } from 'vitest'
import { isExternal, linkAttrs } from './links'

describe('isExternal', () => {
  it('flags other sites and keeps the site itself and relative paths internal', () => {
    expect(isExternal('https://open.spotify.com/album/x')).toBe(true)
    expect(isExternal('https://carlota-sounds.art/musicas/ethereal')).toBe(false)
    expect(isExternal('https://www.carlota-sounds.art/')).toBe(false)
    expect(isExternal('/links')).toBe(false)
    expect(isExternal('#videos')).toBe(false)
  })
})

describe('linkAttrs', () => {
  it('opens external links in a new tab without opener access', () => {
    expect(linkAttrs('https://www.instagram.com/carlota.sounds/')).toEqual({
      target: '_blank',
      rel: 'noopener noreferrer',
    })
    expect(linkAttrs('/en')).toEqual({})
  })
})
