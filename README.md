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

A seção de vídeos lê, no build, a playlist configurada em `src/data/site.ts` (`youtube.playlistId`) e mostra os 15 vídeos mais recentes por data de publicação. Se o YouTube estiver fora do ar, o build continua e a seção não aparece.

**Chave da API do YouTube (recomendado).** Sem chave, o site usa o RSS da playlist, que só traz os **15 primeiros na ordem da playlist**. Vídeos adicionados no fim de uma playlist grande (como "Little Wing") ficam de fora. Com a chave, o build lê a playlist inteira e ordena por data. Para criar (gratuito; cada build usa ~1 das 10.000 unidades diárias):

1. Google Cloud Console → criar um projeto → APIs e serviços → ativar **YouTube Data API v3**.
2. Credenciais → Criar credenciais → Chave de API. Em "Restrições de API", limite a chave à YouTube Data API v3.
3. Na Vercel: Project Settings → Environment Variables → `YOUTUBE_API_KEY` (Production e Preview).
4. Localmente: copie `.env.example` para `.env` e preencha `YOUTUBE_API_KEY`.

Se a API falhar (chave inválida, cota), o build volta para o RSS sozinho.

Para os vídeos novos aparecerem sem precisar de commit, o workflow `.github/workflows/rebuild-daily.yml` dispara um novo deploy todo dia às 06:17 (Brasília). Configuração única:

1. Na Vercel: Project Settings → Git → Deploy Hooks → criar um hook para a branch `main`.
2. No GitHub: Settings → Secrets and variables → Actions → criar o secret `VERCEL_DEPLOY_HOOK_URL` com a URL do hook.

Sem o secret o workflow só avisa e não faz nada. Também dá para rodar manualmente em Actions → Daily rebuild → Run workflow.

## Idiomas

O site é em português (`/`) e inglês (`/en/`). Na Vercel, visitantes cujo navegador não está em português são redirecionados para `/en/` (`vercel.json`). Ao trocar de idioma manualmente, o cookie `lang` guarda a escolha e o redirecionamento deixa de valer.

Os textos da interface ficam em `src/i18n/ui.ts`.

## SEO, compartilhamento e Analytics

- **Sitemap**: gerado no build em `/sitemap-index.xml`, com a versão em pt-BR e em inglês de cada página. O `robots.txt` aponta para ele.
- **Dados estruturados**: a home descreve o artista (`MusicGroup`) e cada lançamento descreve o álbum/single com faixas e durações (`MusicAlbum`), em JSON-LD.
- **Imagem de compartilhamento**: `public/og/default.jpg` (1200x630). Para gerar de novo a partir de outra capa: `npm run og -- src/assets/covers/<slug>.jpg`. As páginas de lançamento usam a própria capa.
- **Google Analytics 4, com consentimento**: na primeira visita aparece um aviso pedindo permissão. Nada do Google é carregado e nenhum cookie é criado antes do "Aceitar". A escolha fica salva no navegador e pode ser mudada em "Preferências de cookies", no rodapé; recusar depois de aceitar desliga a coleta e apaga os cookies `_ga`. O script só carrega em produção, no domínio `carlota-sounds.art` e depois que a página termina de carregar. O ID fica em `src/data/site.ts`.
- **URLs sem barra no final** (`/musicas/ethereal`, `/en`). A Vercel redireciona `/x/` para `/x`.

## Estrutura

```
src/
  assets/      capas, galeria, logo e foto do artista (otimizados no build)
  content/     catálogo: um YAML por lançamento (schema em src/content.config.ts)
  components/  componentes .astro
  data/        site.ts (nome, URLs, plataformas, YouTube, Analytics) e gallery.ts (descrição das fotos)
  i18n/ui.ts   textos em pt-BR e en
  lib/         catálogo, links das plataformas, feed do YouTube, vídeos por lançamento, JSON-LD
  layouts/     layout base com meta tags, fontes, hreflang e Analytics
  pages/       rotas (pt-BR na raiz, inglês em /en, 404 bilíngue)
  styles/      Tailwind + paleta tirada das capas
public/        fontes, ícones, imagem de compartilhamento, robots.txt
scripts/       og-image.mjs (imagem de compartilhamento)
docs/v2/       baseline de performance da v1.6.0
.github/       CI (testes + build) e rebuild diário do feed do YouTube
```
