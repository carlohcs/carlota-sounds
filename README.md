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
  youtube: "abcdefghijk" # opcional, ID do clipe (veja abaixo)
```

Lançamentos com mais de uma faixa podem ter um vídeo por faixa, com `youtube` dentro de cada item de `tracks`.

**Vídeo na página da música:** se o YAML não tiver `youtube`, o build procura na playlist do YouTube (feed com os 15 vídeos mais recentes) um vídeo com o mesmo título do lançamento ou de uma faixa. Ao subir um clipe novo na playlist com o nome da música, ele aparece na página no próximo deploy, sem editar nada. Para clipes mais antigos, que já saíram do feed, informe o ID no YAML.

3. Se o novo lançamento for o destaque, tire `featured: true` do anterior.

O `npm run build` valida todos os campos e aponta o arquivo e o campo com erro.

## Galeria de fotos (seção Sobre)

Coloque as fotos em `src/assets/gallery/` (jpg, png ou webp, de preferência no tamanho original). Elas aparecem na seção Sobre em ordem de nome de arquivo; use `01-`, `02-`… para definir a ordem. O build gera AVIF e WebP. Descreva cada foto em `src/data/gallery.ts` para leitores de tela. Com a pasta vazia, a galeria não aparece.

## Testes

```bash
npm test   # Vitest: funções de src/lib e src/i18n
```

## Vídeos do YouTube

A seção de vídeos lê, no build, o RSS da playlist configurada em `src/data/site.ts` (`youtube.playlistId`) e mostra os 6 vídeos mais recentes. Se o YouTube estiver fora do ar, o build continua e a seção não aparece.

Para os vídeos novos aparecerem sem precisar de commit, o workflow `.github/workflows/rebuild-daily.yml` dispara um novo deploy todo dia às 06:17 (Brasília). Configuração única:

1. Na Vercel: Project Settings → Git → Deploy Hooks → criar um hook para a branch `main`.
2. No GitHub: Settings → Secrets and variables → Actions → criar o secret `VERCEL_DEPLOY_HOOK_URL` com a URL do hook.

Sem o secret o workflow só avisa e não faz nada. Também dá para rodar manualmente em Actions → Daily rebuild → Run workflow.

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
