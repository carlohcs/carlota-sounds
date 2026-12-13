import type { ManualReel } from '@/lib/instagram'

/**
 * Reels shown on the home page when BEHOLD_FEED_ID is not set (with it, the latest reels are
 * read automatically from the Behold feed). Newest first. Empty list = no section.
 *
 * For each reel: the link (Instagram → ⋯ → Copy link), a short caption and, optionally, a
 * vertical poster image saved in src/assets/reels/ and imported here.
 *
 * Example:
 *   import nightWalk from '@/assets/reels/night-walk.jpg'
 *   { url: 'https://www.instagram.com/reel/XXXXXXXXXXX/', caption: 'Night walk', thumbnail: nightWalk, date: '2026-12-01' },
 */
export const reels: ManualReel[] = []
