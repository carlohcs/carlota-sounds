# Baseline de performance – v1.6.0 (Next.js)

Medido em 2026-12-12 com Lighthouse (mobile, headless) em https://carlota-sounds.art.
Relatório completo: [`lighthouse-baseline-1.6.0.json`](./lighthouse-baseline-1.6.0.json).

| Categoria | Nota |
|---|---|
| Performance | **52** |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

| Métrica | Valor | Meta v2.0.0 |
|---|---|---|
| First Contentful Paint | 2.8 s | < 1.5 s |
| Largest Contentful Paint | **28.9 s** | < 2.5 s |
| Total Blocking Time | 550 ms | < 50 ms |
| Cumulative Layout Shift | 0 | < 0.1 |
| Speed Index | 5.7 s | < 2.5 s |
| Peso total | 5 278 KiB | < 500 KiB |

## Maiores requisições

| Recurso | Tamanho |
|---|---|
| `/sounds/files/01-Esperanca.mp3` (pré-carregado no splash) | 4 677 KiB |
| `/_next/static/chunks/pages/_app-*.js` (React + p5 + estado) | 259 KiB |
| `googletagmanager.com/gtag/js` | 177 KiB |
| `/_next/static/chunks/framework-*.js` | 43 KiB |
| Milliard Medium + ExtraLight (`.woff`) | 66 KiB |

O LCP de 28.9 s vem do splash fixo de 5 s somado ao download do MP3 e do JS antes de qualquer conteúdo aparecer.

# Resultado – v2.0.0 (Astro)

Medido em 2026-12-12 com Lighthouse mobile sobre o build de produção servido localmente (`astro preview`).

| Página | Performance / Acessibilidade / Boas práticas / SEO | LCP | TBT | CLS | Peso |
|---|---|---|---|---|---|
| `/` | 100 / 100 / 100 / 100 | 1.6 s | 0 ms | 0 | 369 KiB |
| `/en` | 100 / 100 / 100 / 100 | 1.6 s | 0 ms | 0 | 369 KiB |
| `/musicas/can-i-sleep` | 100 / 100 / 100 / 100 | 1.5 s | 0 ms | 0 | 167 KiB |
| `/links` | 100 / 100 / 100 / 100 | 0.9 s | 0 ms | 0 | 147 KiB |
| `/404` | 100 / 100 / 100 / 66¹ | – | 0 ms | 0 | – |

¹ `noindex` de propósito: página de erro não deve aparecer em buscadores.

| Métrica (home, mobile) | v1.6.0 | v2.0.0 |
|---|---|---|
| Performance | 52 | **100** |
| LCP | 28.9 s | **1.6 s** |
| TBT | 550 ms | **0 ms** |
| Peso total | 5 278 KiB | **369 KiB**² |

² Inclui as miniaturas dos carrosséis de vídeos e fotos, que só carregam quando entram na tela.
