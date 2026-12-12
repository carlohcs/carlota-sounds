import { describe, expect, it } from 'vitest'
import { localizePath, toLocale, ui, useTranslations } from './ui'

describe('localizePath', () => {
  it('keeps pt-br paths at the root', () => {
    expect(localizePath('/', 'pt-br')).toBe('/')
    expect(localizePath('/links', 'pt-br')).toBe('/links')
  })

  it('prefixes English paths with /en', () => {
    expect(localizePath('/', 'en')).toBe('/en/')
    expect(localizePath('links', 'en')).toBe('/en/links')
  })
})

describe('toLocale', () => {
  it('falls back to pt-br for unknown or missing locales', () => {
    expect(toLocale('en')).toBe('en')
    expect(toLocale('fr')).toBe('pt-br')
    expect(toLocale(undefined)).toBe('pt-br')
  })
})

describe('ui dictionary', () => {
  it('has the same keys in both languages', () => {
    expect(Object.keys(ui.en).sort()).toEqual(Object.keys(ui['pt-br']).sort())
  })

  it('translates by locale', () => {
    expect(useTranslations('en')('nav.releases')).toBe('Releases')
    expect(useTranslations('pt-br')('nav.releases')).toBe('Lançamentos')
  })
})
