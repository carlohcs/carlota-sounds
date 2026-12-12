import type { UIKey } from '@/i18n/ui'

type ReleaseKind = {
  type: 'single' | 'ep' | 'album'
  isCover: boolean
  featuring: readonly string[]
}

/** Join names as "A", "A e B", "A, B e C" (or "and" in English). */
export function joinNames(names: readonly string[], and: string): string {
  if (names.length <= 1) return names.join('')
  return `${names.slice(0, -1).join(', ')} ${and} ${names.at(-1)}`
}

/**
 * Short description of a release, e.g. "Single", "EP", "Cover com José Williams Diniz".
 * A cover is labelled as such instead of its format.
 */
export function describeRelease(release: ReleaseKind, t: (key: UIKey) => string): string {
  const kind = release.isCover ? t('release.cover') : t(`release.${release.type}`)
  return release.featuring.length ? `${kind} ${t('release.with')} ${joinNames(release.featuring, t('list.and'))}` : kind
}

/** Lowercase the first word for use mid-sentence, keeping acronyms such as "EP" intact. */
export function lowerFirstWord(text: string): string {
  const [first, ...rest] = text.split(' ')
  const lowered = first === first.toUpperCase() ? first : first.toLowerCase()
  return [lowered, ...rest].join(' ')
}
