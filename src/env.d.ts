interface ImportMetaEnv {
  /** YouTube Data API v3 key (optional). Without it the playlist is read from its RSS feed. */
  readonly YOUTUBE_API_KEY?: string
  /** Instagram API long-lived token (optional). Without it the reels come from src/data/reels.ts. */
  readonly INSTAGRAM_ACCESS_TOKEN?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
