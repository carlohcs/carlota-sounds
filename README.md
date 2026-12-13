# carlota-sounds.art

Site oficial do **Carlota Sounds**, o projeto instrumental de Carlos Henrique, produtor e guitarrista brasileiro.

- **No ar:** https://carlota-sounds.art (em inglês: https://carlota-sounds.art/en)
- **Link da bio do Instagram:** https://carlota-sounds.art/links
- **Versão atual:** 2.0.0, feita com [Astro](https://astro.build) e [Tailwind CSS](https://tailwindcss.com), gerada como HTML estático e publicada na [Vercel](https://vercel.com).
- **Versão anterior:** 1.6.0 (Next.js + p5.sound), preservada na branch `legacy/1.6.x` e na [release 1.6.0](https://github.com/carlohcs/carlota-sounds/releases/tag/1.6.0).

## Sumário

- [O que tem no site](#o-que-tem-no-site)
- [Desenvolvimento](#desenvolvimento)
- [Tarefas do dia a dia](#tarefas-do-dia-a-dia)
- [Vídeos do YouTube](#vídeos-do-youtube)
- [Idiomas](#idiomas)
- [Performance](#performance)
- [SEO, compartilhamento e Analytics](#seo-compartilhamento-e-analytics)
- [Deploy](#deploy)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Solução de problemas](#solução-de-problemas)

## O que tem no site

| Página | Endereço | Conteúdo |
|---|---|---|
| Home | `/` e `/en` | Lançamento em destaque, grade de lançamentos, carrossel de vídeos, reels do Instagram, seção Sobre com galeria de fotos |
| Música | `/musicas/<slug>` e `/en/music/<slug>` | Capa, player do Spotify, links das plataformas, vídeos, faixas e navegação entre lançamentos |
| Links | `/links` e `/en/links` | Página de uma coluna para a bio do Instagram |
| 404 | qualquer endereço inexistente | Página de erro em português e inglês |

Comportamentos que valem para o site todo:

- **Players só no clique.** Spotify e YouTube aparecem como um botão. O player real (e o código dele) só carrega quando a pessoa clica. No Spotify, o mesmo clique já inicia a música, exceto no Safari, que exige um segundo clique no play.
- **Links externos em nova guia**, com `rel="noopener noreferrer"`. Os links internos abrem na mesma guia. A regra fica em `src/lib/links.ts` (`linkAttrs`); use-a em qualquer `<a>` novo.
- **Botão Compartilhar** no destaque da home e em cada página de música: abre o compartilhamento do sistema no celular ou copia o link no desktop.
- **Menu fixo** que encolhe para 80% da largura ao rolar a página.
- **Movimento reduzido:** com a preferência do sistema ativada, as animações (sementes, zoom das capas, transições) param.

## Desenvolvimento

Requer **Node.js 22.12 ou superior** (o CI usa Node 24).

```bash
npm install
npm run dev      # servidor local em http://localhost:4321
npm run build    # verifica tipos (astro check) e gera o site em dist/
npm run preview  # serve o dist/ localmente, como em produção
npm test         # testes (Vitest)
npm run format   # formata o código (Prettier)
npm run og       # gera a imagem de compartilhamento (veja abaixo)
npm run instagram:token  # gera ou renova o token do Instagram (veja "Reels do Instagram")
```

Variáveis de ambiente são opcionais. Para usá-las localmente, copie `.env.example` para `.env`. O `.env` não vai para o git.

| Variável | Para que serve | Sem ela |
|---|---|---|
| `YOUTUBE_API_KEY` | Lê a playlist inteira do YouTube e ordena por data | Usa o RSS (só os 15 primeiros da playlist) |
| `INSTAGRAM_ACCESS_TOKEN` | Lista os últimos reels automaticamente | Usa a lista manual em `src/data/reels.ts` |

## Tarefas do dia a dia

### Adicionar um lançamento

1. Coloque a capa em `src/assets/covers/<slug>.jpg`. Deve ser quadrada, de preferência com 1400px ou mais. O build gera as versões em AVIF e WebP.
2. Crie `src/content/releases/<slug>.yaml`. O nome do arquivo vira o endereço da página (`/musicas/<slug>`):

```yaml
title: Nome da Música
date: 2026-01-30
type: single # single | ep | album
isCover: false # opcional: true quando é cover de outro artista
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
  youtube: "abcdefghijk" # opcional, ID do clipe (veja "Vídeos do YouTube")
```

3. Se o novo lançamento for o destaque, tire `featured: true` do anterior. Sem nenhum marcado, o destaque é o mais recente.

O `npm run build` valida todos os campos. Se algo estiver errado, ele aponta o arquivo e o campo, por exemplo `links.spotify: Spotify album URL` ou `tracks.0.duration: use m:ss`. O link do Spotify aceita o formato copiado do app (`/intl-pt/album/...?si=...`).

Lançamentos com mais de uma faixa podem ter um vídeo por faixa, com `youtube` dentro de cada item de `tracks`.

### Galeria de fotos (seção Sobre)

1. Coloque as fotos em `src/assets/gallery/` (jpg, png ou webp), de preferência no tamanho original.
2. A ordem segue o nome do arquivo. Use `01-`, `02-`… para definir a ordem.
3. Descreva cada foto em `src/data/gallery.ts`, em português e inglês, para leitores de tela. Fotos sem descrição recebem uma genérica.

Ao clicar, a foto abre ampliada num carrossel (até 1280px, sem ampliar além do original). Com a pasta vazia, a galeria não aparece.

### Trocar textos, links e redes

| O quê | Onde |
|---|---|
| Textos da interface (pt-BR e en) | `src/i18n/ui.ts` |
| Links das plataformas e redes (Spotify, Instagram…) | `src/data/site.ts` (`platforms`) |
| Playlist do YouTube, ID do Analytics, imagem de compartilhamento | `src/data/site.ts` (`site`) |
| Descrição das fotos da galeria | `src/data/gallery.ts` |
| Paleta de cores e fontes | `src/styles/global.css` (`@theme`) |

O teste `ui dictionary` falha se uma chave existir em um idioma e faltar no outro.

### Reels do Instagram

A home mostra os últimos reels num carrossel, logo depois dos vídeos. Cada card é um link para o reel no Instagram (abre em nova guia). O script de incorporação do Instagram não é carregado, para o site continuar rápido. Sem reels, a seção não aparece.

Há duas formas de alimentar a seção:

1. **Lista manual (sem configurar nada):** edite `src/data/reels.ts`. Para cada reel, coloque o link (no Instagram: ⋯ → Copiar link), uma legenda curta e, se quiser, uma capa vertical salva em `src/assets/reels/`.
2. **Automático:** com a variável `INSTAGRAM_ACCESS_TOKEN`, o build busca os 12 reels mais recentes pela API do Instagram, já com capa, legenda e data. Se a API falhar ou o token vencer, o site usa a lista manual.

#### Como gerar o `INSTAGRAM_ACCESS_TOKEN`

Requisitos: a @carlota.sounds precisa ser **conta profissional** e estar como **Testador do Instagram** num app da Meta (developers.facebook.com → app do tipo Business → caso de uso "Gerenciar mensagens e conteúdo no Instagram" → Funções → Testadores do Instagram; aceite o convite em https://www.instagram.com/accounts/manage_access/).

O botão "Gerar token" do painel da Meta exige um portfólio empresarial e costuma travar. O script `npm run instagram:token` faz o mesmo pelo login direto do Instagram:

1. No painel do app, em **Configuração da API com login do Instagram → Configurar o login do Instagram para empresas**, copie o **ID do app do Instagram** e a **chave secreta do app do Instagram**, e cadastre `https://carlota-sounds.art/` em **URIs de redirecionamento do OAuth válidos**.
2. No `.env`, preencha `INSTAGRAM_APP_ID` e `INSTAGRAM_APP_SECRET`.
3. Rode `npm run instagram:token`. O script mostra um link: abra no navegador logado como @carlota.sounds e autorize.
4. O navegador vai para `https://carlota-sounds.art/?code=…`. Copie o endereço inteiro da barra e cole no terminal.
5. O script troca o código pelo token de 60 dias, confirma o usuário e salva `INSTAGRAM_ACCESS_TOKEN` no `.env`. O token não aparece inteiro na tela.
6. Copie esse valor para a Vercel (Project Settings → Environment Variables, Production e Preview) e faça um novo deploy.

O código do passo 4 vale 1 hora e só pode ser usado uma vez; se der erro, repita a partir do passo 3.

**Renovação:** o token vale 60 dias. Antes de vencer (e com pelo menos 24 horas de uso), rode `npm run instagram:token -- --refresh` e atualize o valor na Vercel. Se vencer, refaça os passos 3 a 6.

### Imagem de compartilhamento

A prévia que aparece ao compartilhar a home fica em `public/og/default.jpg` (1200x630). Para gerar de novo a partir de outra capa:

```bash
npm run og -- src/assets/covers/<slug>.jpg
```

As páginas de música geram a prévia a partir da própria capa.

## Vídeos do YouTube

A home mostra os 15 vídeos mais recentes da playlist configurada em `src/data/site.ts` (`youtube.playlistId`), num carrossel. A lista é lida no momento do build. Se o YouTube estiver fora do ar, o build continua e a seção não aparece.

### Chave da API (recomendado)

Sem chave, o site usa o RSS da playlist. Ele só traz os **15 primeiros na ordem da playlist**, não os mais recentes. Um vídeo adicionado no fim de uma playlist grande fica de fora até a playlist ser reordenada. Com a chave, o build lê a playlist inteira e ordena por data de publicação.

A chave é gratuita, e cada build usa cerca de 1 das 10.000 unidades diárias. Para criar:

1. No [Google Cloud Console](https://console.cloud.google.com), crie um projeto e, em "APIs e serviços", ative a **YouTube Data API v3**.
2. Em Credenciais → Criar credenciais → Chave de API. Em "Restrições de API", limite a chave à YouTube Data API v3.
3. Na Vercel: Project Settings → Environment Variables → `YOUTUBE_API_KEY` (Production e Preview).
4. Localmente: preencha `YOUTUBE_API_KEY` no `.env`.

Se a API falhar (chave inválida, cota esgotada), o build volta para o RSS sozinho.

### Vídeo na página de cada música

1. Se o YAML da música tiver `youtube` (no lançamento ou em uma faixa), esse vídeo é usado.
2. Se não tiver, o build procura na playlist um vídeo com o mesmo título do lançamento ou de uma faixa. A comparação ignora acentos, maiúsculas e sufixos como "- Cover" ou "feat. Fulano". Um clipe novo, subido com o nome da música, aparece sozinho no próximo deploy.
3. Clipes antigos que já saíram do feed precisam ter o ID escrito no YAML.

### Atualização diária

O workflow `.github/workflows/rebuild-daily.yml` dispara um novo deploy todo dia às 06:17 (Brasília), para os vídeos novos aparecerem sem precisar de commit. Configuração única:

1. Na Vercel: Project Settings → Git → Deploy Hooks → criar um hook para a branch `main`.
2. No GitHub: Settings → Secrets and variables → Actions → criar o secret `VERCEL_DEPLOY_HOOK_URL` com a URL do hook.

Sem o secret, o workflow só avisa e não faz nada. Também dá para rodar manualmente em Actions → Daily rebuild → Run workflow.

## Idiomas

O site é em português (`/`) e inglês (`/en`).

- **Redirecionamento automático:** na Vercel (`vercel.json`), visitantes cujo navegador não está em português (qualquer variante: pt-BR, pt-PT…) vão para a versão em inglês. Vale para `/` e `/links`.
- **Escolha manual:** ao trocar de idioma pelo link no rodapé, o cookie `lang` guarda a escolha e o redirecionamento deixa de valer.
- **Buscadores** (que não enviam idioma) não são redirecionados.
- As páginas de música têm endereços traduzidos: `/musicas/<slug>` em português e `/en/music/<slug>` em inglês.

O redirecionamento só funciona no deploy da Vercel, não no `npm run dev`.

## Performance

Medido com Lighthouse mobile sobre o build de produção. O comparativo completo está em `docs/v2/baseline.md`.

| | v1.6.0 | v2.0.0 |
|---|---|---|
| Performance (home) | 52 | **100** |
| Acessibilidade / Boas práticas / SEO | 100 / 100 / 100 | **100 / 100 / 100** |
| LCP (maior elemento visível) | 28.9 s | **1.6 s** |
| Bloqueio da página (TBT) | 550 ms | **0 ms** |
| Peso da home | 5.3 MB | **369 KB** |

O que mantém esses números:

- HTML estático, sem framework de JavaScript no navegador. Só existem pequenos scripts para os players, carrosséis, lightbox, menu e compartilhar.
- Imagens em AVIF/WebP, no tamanho certo para cada tela, com carregamento sob demanda abaixo da dobra.
- Fontes próprias em `woff2`, reduzidas aos caracteres usados e pré-carregadas.
- Animações só com CSS, usando `transform` e `opacity`. Evite `mix-blend-mode` sobre elementos animados: ele chegou a custar 3.5 s de bloqueio no celular.

Para medir localmente:

```bash
npm run build && npm run preview
npx lighthouse http://localhost:4321 --form-factor=mobile --only-categories=performance
```

## SEO, compartilhamento e Analytics

- **Sitemap:** gerado no build em `/sitemap-index.xml`, com a versão em pt-BR e em inglês de cada página. O `robots.txt` aponta para ele.
- **Dados estruturados (JSON-LD):** a home descreve o artista (`MusicGroup`) e cada página de música descreve o lançamento (`MusicAlbum`), com faixas, durações e convidados.
- **URLs sem barra no final** (`/musicas/ethereal`, `/en`). A Vercel redireciona `/x/` para `/x`.
- **Google Analytics 4, com consentimento:**
  - na primeira visita aparece um aviso pedindo permissão;
  - nada do Google é carregado e nenhum cookie é criado antes do "Aceitar";
  - a escolha fica salva no navegador e pode ser mudada em "Preferências de cookies", no rodapé. Recusar depois de aceitar desliga a coleta e apaga os cookies `_ga`;
  - o script só carrega em produção, no domínio `carlota-sounds.art`, e depois que a página termina de carregar. Previews da Vercel e testes locais não enviam dados.
- **Eventos do Analytics** (só para quem aceitou os cookies): `follow_click` (Instagram e YouTube), `listen_click` (Spotify, Apple Music, Deezer, YouTube Music), `video_play` e `share`, com a plataforma e a seção da página. Marque `follow_click` como evento principal em Administrador → Eventos para medir quantas visitas viram seguidores.
- **Link da bio com rastreamento:** para separar as visitas do Instagram no Analytics, use
  `https://carlota-sounds.art/links?utm_source=instagram&utm_medium=social&utm_campaign=bio`.
- **Anúncios:** o plano para investir R$50 em Instagram e YouTube está em `docs/plano-anuncios-50.md`.

## Deploy

| Branch | O que acontece |
|---|---|
| `main` | Deploy de produção automático na Vercel (carlota-sounds.art) |
| qualquer outra | Deploy de preview na Vercel, com endereço próprio |
| `legacy/1.6.x` | Código da versão 1.6.0, só para consulta |

O GitHub Actions (`.github/workflows/ci.yml`) roda os testes e o build a cada push em `main` e `release/**` e em todo pull request.

**Versões:** cada versão tem uma tag sem prefixo (`1.6.0`, `2.0.0`) e uma release no GitHub com as notas. O número fica em `package.json`.

**Configurações da Vercel** (`vercel.json`): redirecionamento de idioma, URLs sem barra final, cache longo para arquivos com hash (`/_astro/`, `/fonts/`) e cabeçalhos de segurança (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

## Estrutura do projeto

```
src/
  assets/        capas, galeria, logo e foto do artista (otimizados no build)
  components/    componentes .astro (hero, cards, players, carrosséis, lightbox, menu, rodapé…)
  content/       catálogo: um YAML por lançamento (schema em src/content.config.ts)
  data/          site.ts (nome, URLs, plataformas, YouTube, Analytics) e gallery.ts (descrição das fotos)
  i18n/ui.ts     textos em pt-BR e en, e funções de endereço por idioma
  layouts/       layout base: meta tags, fontes, hreflang, JSON-LD e Analytics
  lib/           catálogo, links, feed do YouTube, vídeos por lançamento, JSON-LD (com testes *.test.ts)
  pages/         rotas: pt-BR na raiz, inglês em /en, 404 bilíngue
  styles/        Tailwind + paleta tirada das capas
public/          fontes, ícones, imagem de compartilhamento, robots.txt, manifest
scripts/         og-image.mjs (imagem de compartilhamento) e instagram-token.mjs (token dos reels)
docs/            comparativo de performance (v2/) e plano de anúncios
.github/         CI (testes + build) e rebuild diário dos vídeos
```

## Solução de problemas

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Um vídeo novo não aparece no site | Está fora dos 15 primeiros da playlist, ou o site ainda não foi reconstruído | Configure a `YOUTUBE_API_KEY` ou mova o vídeo para o topo da playlist. Depois rode o "Daily rebuild" ou faça um deploy |
| O build falha com erro de schema | Algum campo de um YAML de lançamento está errado | A mensagem aponta o arquivo e o campo |
| A seção de vídeos sumiu | O YouTube não respondeu durante o build | Rode o build de novo. O resto do site não é afetado |
| O redirecionamento de idioma não funciona localmente | Ele só existe na Vercel | Teste no deploy de preview |
| O ícone da aba não mudou | Cache do navegador | Recarregue com Cmd+Shift+R |
| O Spotify não toca no primeiro clique | O Safari bloqueia reprodução automática | Comportamento esperado: no Safari é preciso clicar no play do player |
| Quero ver o aviso de cookies de novo | A escolha está salva no navegador | Rode `localStorage.removeItem('analytics-consent')` no console |
