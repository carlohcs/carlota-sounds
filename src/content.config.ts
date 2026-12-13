import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

/** Text available in both site languages */
const localized = z.object({ 'pt-br': z.string().min(1), en: z.string().min(1) })

const releases = defineCollection({
  // One YAML file per release; the file name is the slug (/musicas/<slug>)
  loader: glob({ pattern: '*.yaml', base: './src/content/releases' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      type: z.enum(['single', 'ep', 'album']),
      /** Cover version of someone else's song */
      isCover: z.boolean().default(false),
      featuring: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: localized,
      description: localized.optional(),
      language: z.enum(['pt', 'en', 'instrumental']).optional(),
      tags: z.array(z.string()).default([]),
      tracks: z
        .array(
          z.object({
            title: z.string(),
            duration: z.string().regex(/^\d{1,2}:\d{2}$/, 'use m:ss'),
            /** YouTube video ID of this track's own video (multi-track releases) */
            youtube: z
              .string()
              .regex(/^[\w-]{11}$/, 'YouTube video ID')
              .optional(),
          }),
        )
        .min(1),
      links: z.object({
        spotify: z.url().refine((u) => u.startsWith('https://open.spotify.com/album/'), 'Spotify album URL'),
        appleMusic: z.url().optional(),
        deezer: z.url().optional(),
        /** YouTube video ID of the official video, if any */
        youtube: z
          .string()
          .regex(/^[\w-]{11}$/, 'YouTube video ID')
          .optional(),
      }),
      /** Shown in the home hero and at the top of /links */
      featured: z.boolean().default(false),
    }),
})

export const collections = { releases }
