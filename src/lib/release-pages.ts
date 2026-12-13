import { getImage } from 'astro:assets'
import { platforms, site } from '@/data/site'
import { formatDate, htmlLang, releasePath, useTranslations, type Locale } from '@/i18n/ui'
import { describeRelease, joinNames, lowerFirstWord } from '@/lib/format'
import { releasePlatformLinks } from '@/lib/platforms'
import { getReleases, type Release } from '@/lib/releases'
import { artistJsonLd, releaseJsonLd } from '@/lib/structured-data'

/** One page per release, with its newer and older neighbours for navigation. */
export async function getReleaseStaticPaths() {
  const releases = await getReleases()
  return releases.map((release, i) => ({
    params: { slug: release.id },
    props: { release, newer: releases[i - 1], older: releases[i + 1] },
  }))
}

/** Meta description, e.g. "Ethereal: single de Carlota Sounds, lançado em 21 de novembro de 2025. Ouça no Spotify e Apple Music." */
export function releaseDescription(release: Release, locale: Locale) {
  const t = useTranslations(locale)
  const { title, date, links } = release.data
  const kind = lowerFirstWord(describeRelease(release.data, t))
  const where = joinNames(
    releasePlatformLinks(links).map((l) => l.name),
    t('list.and'),
  )
  return locale === 'en'
    ? `${title}: ${kind} by ${site.name}, released on ${formatDate(date, locale)}. Listen on ${where}.`
    : `${title}: ${kind} de ${site.name}, lançado em ${formatDate(date, locale)}. Ouça no ${where}.`
}

/** 1000px JPEG of the cover for link previews (og:image). */
export async function releaseOgImage(release: Release) {
  const image = await getImage({ src: release.data.cover, width: 1000, height: 1000, format: 'jpg', quality: 80 })
  return image.src
}

/** The artist as described to search engines, in the page's language. */
export function siteArtist(locale: Locale) {
  return {
    name: site.name,
    url: site.url,
    image: new URL(site.ogImage, site.url).href,
    description: useTranslations(locale)('site.description'),
    sameAs: platforms.map((p) => p.url),
  }
}

export function homeJsonLd(locale: Locale) {
  return artistJsonLd(siteArtist(locale))
}

/** MusicAlbum data for a release page; `ogImage` is the page's preview image path. */
export function releasePageJsonLd(release: Release, locale: Locale, ogImage: string) {
  return releaseJsonLd(release.data, {
    url: new URL(releasePath(release.id, locale), site.url).href,
    image: new URL(ogImage, site.url).href,
    artist: siteArtist(locale),
    inLanguage: htmlLang[locale],
  })
}
