import type { ManualReel } from '@/lib/instagram'

/**
 * Reels shown on the home page when INSTAGRAM_ACCESS_TOKEN is not set (with the token the
 * latest reels are read automatically). Newest first. Empty list = no section.
 *
 * For each reel: the link (Instagram → ⋯ → Copy link), a short caption and, optionally, a
 * vertical poster image saved in src/assets/reels/ and imported here.
 *
 * Example:
 *   import nightWalk from '@/assets/reels/night-walk.jpg'
 *   { url: 'https://www.instagram.com/reel/XXXXXXXXXXX/', caption: 'Night walk', thumbnail: nightWalk, date: '2026-12-01' },
 */
export const reels: ManualReel[] = []
