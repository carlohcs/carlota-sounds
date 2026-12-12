# Catalog seed (Etapa 2)

Fontes: Spotify (embed), Apple Music (iTunes lookup), Deezer (API pública). Verificado em 2026-12-12.
Links usam sempre o **álbum** no Spotify: `https://open.spotify.com/album/{id}` → embed `https://open.spotify.com/embed/album/{id}`.

| slug | data | tipo | spotify album | apple | deezer | youtube | capa (melhor fonte) |
|---|---|---|---|---|---|---|---|
| ethereal | 2025-11-21 | single | 2cXtFQsbYzIMp8FWmkPUQA | 1852396989 | 853338932 | – | apple 1400 |
| can-i-sleep | 2023-04-13 | ep (4 faixas: Drops of Sleep, Penumbra, God's Help, …) | 1XBGRYe9XCE8V5AtIJfGue | 1680245194 | 424355347 | – | apple 1400 |
| ive-always-been-here | 2022-07-16 | single | 42zaeisVegbcqgybNLS79J | 1633713412 | – | – | apple 1400 |
| an-impasse | 2022-03-31 | single | 6KY1uNCzyh336AQ3KMTDgx | – | 307962527 | rqFShiMqO9U | deezer 1000 |
| stay-home-stay-safe | 2022-02-09 | single, feat. Nathany Mendonça | 7kThKwT1WL3ef5FDc2mhIv | – | 292818242 | qlgAsgT90pA | deezer 1000 |
| a-new-time | 2021-12-31 | single | 4MK23pZdUZt3Tji8dErKrn | 1602596670 | 283892672 | 8jxJlRRbLdo | apple 1400 |
| endless-refuge | 2021-06-24 | single | 5WGs8ANNXBYlLJJqkE5qVK | 1587439834 | – | DP08ShbyzFI | apple 1400 |
| propositos-inacabados | 2021-05-17 | single (2 faixas: Esperança, Passos de um Solitário) | 5q0xySqGjbXS4swtMiiGFX | 1565470583 | 226166562 | – | apple 1400 |
| epifania | 2020-08-23 | single | 2OlGcymUg2XTvMJtUufk2V | – | – | – | spotify 640 |
| restos-do-que-nao-aconteceu | 2020-08-11 | single | 1UrmJgkWSHr7Vbcf5IEX4a | – | 231574202 | – | deezer 1000 |
| greensleeves | 2020-07-22 | cover, feat. José Williams Diniz | 4ddvH9nKxb4p0u9hPC6W6g | 1587346302 | – | – | apple 1400 |
| um-fim-ensurdecedor | 2020-07-08 | single | 6Kn8wKtJja3f9phZk6Eqb9 | 1576273858 | – | – | apple 1400 |

- Apple: `https://music.apple.com/br/album/{id}` · Deezer: `https://www.deezer.com/album/{id}`
- Capas Spotify 640px: `visualIdentity.image` do embed do álbum.

## YouTube

- Feed de vídeos: playlist `PLcWt3yyIBm1Ebd_8c_KukAIFVPDYYReV1` ("Videoclipes")
  → `https://www.youtube.com/feeds/videos.xml?playlist_id=PLcWt3yyIBm1Ebd_8c_KukAIFVPDYYReV1`
- O feed traz até 15 itens em ordem de playlist (não cronológica) → ordenar por `published` no build.
- Canal do artista: `UCMZw5OL9LEscJNWZfdJbu-Q`. Canal "Topic": `UCg3L9N9ZCeQ8JB4qhdL8qlg` (sem feed de uploads).
