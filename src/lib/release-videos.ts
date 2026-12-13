import type { Video } from '@/lib/youtube'

export type ReleaseVideo = { id: string; title: string }

type ReleaseLike = {
  title: string
  links: { youtube?: string }
  tracks: { title: string; youtube?: string }[]
}

/**
 * Comparable form of a song title: no accents, case or punctuation, and without the suffixes
 * video titles tend to carry ("- Cover", "- feat. X", "(Official video)", "· Artist").
 *   "Stay home, stay safe - feat Nathany Mendonça" -> "stay home stay safe"
 *   "Restos do Que Não Aconteceu"                  -> "restos do que nao aconteceu"
 */
export function normalizeTitle(title: string): string {
  // Cut the suffix before stripping accents: "·" is itself a Unicode diacritic
  return title
    .toLowerCase()
    .split(/\s+[-–—·|]\s+|\s+\(|\s+feat\.?\s/)[0]
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^\p{Letter}\p{Number}]+/gu, ' ')
    .trim()
}

/**
 * Videos to show on a release page, in order:
 * 1. IDs written in the catalog (release-level `links.youtube`, then per-track `youtube`);
 * 2. otherwise, videos from the playlist feed whose title matches the release or a track.
 * The feed only lists the latest uploads, so (2) is what picks up new releases automatically;
 * older clips are listed explicitly in the YAML.
 */
export function releaseVideos(release: ReleaseLike, feed: Video[]): ReleaseVideo[] {
  const explicit: ReleaseVideo[] = [
    ...(release.links.youtube ? [{ id: release.links.youtube, title: release.title }] : []),
    ...release.tracks.filter((t) => t.youtube).map((t) => ({ id: t.youtube!, title: t.title })),
  ]
  if (explicit.length > 0) return dedupe(explicit)

  const byTitle = new Map(feed.map((v) => [normalizeTitle(v.title), v]))
  const titles = [release.title, ...release.tracks.map((t) => t.title)]
  const matched = titles.flatMap((title) => {
    const video = byTitle.get(normalizeTitle(title))
    return video ? [{ id: video.id, title }] : []
  })
  return dedupe(matched)
}

function dedupe(videos: ReleaseVideo[]) {
  const seen = new Set<string>()
  return videos.filter((v) => !seen.has(v.id) && seen.add(v.id))
}
