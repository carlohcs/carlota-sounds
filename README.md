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

## Idiomas

O site é em português (`/`) e inglês (`/en/`). Na Vercel, visitantes cujo navegador não está em português são redirecionados para `/en/` (`vercel.json`). Ao trocar de idioma manualmente, o cookie `lang` guarda a escolha e o redirecionamento deixa de valer.

Os textos da interface ficam em `src/i18n/ui.ts`.

## Estrutura

```
src/
  assets/      logo, dandelion, foto do artista (otimizados no build)
  components/  componentes .astro
  data/site.ts nome, URLs, plataformas, IDs do YouTube e Analytics
  i18n/ui.ts   textos em pt-BR e en
  layouts/     layout base com meta tags, fontes e hreflang
  pages/       rotas (pt-BR na raiz, inglês em /en)
  styles/      Tailwind + paleta tirada das capas
docs/v2/       baseline de performance, catálogo e protótipo visual
```
