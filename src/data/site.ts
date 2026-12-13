export const site = {
  name: 'Carlota Sounds',
  url: 'https://carlota-sounds.art',
  author: 'Carlos Henrique Carvalho de Santana',
  themeColor: '#1d1820',
  ogImage: '/og/default.jpg',
  twitter: '@carlohcs',
  analytics: {
    ga4: 'G-Y3RZ09PXYR',
  },
  youtube: {
    /** Videoclip playlist, read at build time (Data API with a key, otherwise RSS) */
    playlistId: 'PLcWt3yyIBm1Ebd_8c_KukAIFVPDYYReV1',
    playlistUrl: 'https://www.youtube.com/playlist?list=PLcWt3yyIBm1Ebd_8c_KukAIFVPDYYReV1',
    /** @carlota.sounds */
    channelId: 'UCMZw5OL9LEscJNWZfdJbu-Q',
  },
} as const

export type PlatformId = 'spotify' | 'appleMusic' | 'deezer' | 'youtubeMusic' | 'youtube' | 'instagram'

export const platforms: { id: PlatformId; name: string; url: string }[] = [
  { id: 'spotify', name: 'Spotify', url: 'https://open.spotify.com/artist/4Kv6CaJSSTkaD9QHgjvrIn' },
  { id: 'appleMusic', name: 'Apple Music', url: 'https://music.apple.com/br/artist/carlota-sounds/1564688803' },
  { id: 'deezer', name: 'Deezer', url: 'https://www.deezer.com/artist/131229372' },
  { id: 'youtubeMusic', name: 'YouTube Music', url: 'https://music.youtube.com/channel/UCg3L9N9ZCeQ8JB4qhdL8qlg' },
  { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@carlota.sounds' },
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/carlota.sounds/' },
]
