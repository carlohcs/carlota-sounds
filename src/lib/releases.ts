import { getCollection, type CollectionEntry } from 'astro:content'

export type Release = CollectionEntry<'releases'>

/** All releases, newest first. */
export async function getReleases(): Promise<Release[]> {
  const releases = await getCollection('releases')
  return releases.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

/** The release marked `featured: true`, or the newest one if none is marked. */
export async function getFeaturedRelease(): Promise<Release> {
  const releases = await getReleases()
  const featured = releases.filter((r) => r.data.featured)
  if (featured.length > 1) {
    throw new Error(`Only one release can be featured, found: ${featured.map((r) => r.id).join(', ')}`)
  }
  return featured[0] ?? releases[0]
}
