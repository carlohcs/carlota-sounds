interface ImportMetaEnv {
  /** YouTube Data API v3 key (optional). Without it the playlist is read from its RSS feed. */
  readonly YOUTUBE_API_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
