# carlota-sounds.art

Site oficial do Carlota Sounds, o projeto instrumental de Carlos Henrique, produtor e guitarrista brasileiro.

Versão 2 feita com [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com), gerada como HTML estático e publicada na Vercel. A versão 1 (Next.js + p5.sound) está na branch `legacy/1.6.x` e na release `1.6.0`.

## Desenvolvimento

Requer Node.js 22.12 ou superior.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + build estático em dist/
npm run preview  # serve o dist/ localmente
```

## Como adicionar um lançamento

1. Coloque a capa em `src/assets/covers/<slug>.jpg` (quadrada, de preferência 1400px ou mais). O build gera AVIF e WebP.
2. Crie `src/content/releases/<slug>.yaml`. O nome do arquivo vira a URL (`/musicas/<slug>`):

```yaml
title: Nome da Música
date: 2026-01-30
type: single # single | ep | album
featuring: # opcional
  - Nome Convidado
featured: true # opcional: aparece no topo da home e do /links (só um lançamento por vez)
cover: ../../assets/covers/nome-da-musica.jpg
coverAlt:
  pt-br: Descrição da capa para leitores de tela
  en: Cover description for screen readers
tracks:
  - title: Nome da Música
    duration: "3:21"
links:
  spotify: https://open.spotify.com/album/... # obrigatório, link do álbum
  appleMusic: https://music.apple.com/br/album/... # opcional
  deezer: https://www.deezer.com/album/... # opcional
  youtube: "abcdefghijk" # opcional, ID do vídeo
```

3. Se o novo lançamento for o destaque, tire `featured: true` do anterior.

O `npm run build` valida todos os campos e aponta o arquivo e o campo com erro.

## Testes

```bash
npm test   # Vitest: funções de src/lib e src/i18n
```

## Idiomas

O site é em português (`/`) e inglês (`/en/`). Na Vercel, visitantes cujo navegador não está em português são redirecionados para `/en/` (`vercel.json`). Ao trocar de idioma manualmente, o cookie `lang` guarda a escolha e o redirecionamento deixa de valer.

Os textos da interface ficam em `src/i18n/ui.ts`.

## Estrutura

```
src/
  assets/      capas, logo, dandelion, foto do artista (otimizados no build)
  content/     catálogo: um YAML por lançamento (schema em src/content.config.ts)
  components/  componentes .astro
  data/site.ts nome, URLs, plataformas, IDs do YouTube e Analytics
  i18n/ui.ts   textos em pt-BR e en
  lib/         consultas ao catálogo e links das plataformas
  layouts/     layout base com meta tags, fontes e hreflang
  pages/       rotas (pt-BR na raiz, inglês em /en)
  styles/      Tailwind + paleta tirada das capas
docs/v2/       baseline de performance e protótipo visual
```
