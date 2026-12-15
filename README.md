# Portfólio — Gustavo Bozzo (v1)

React + Vite · [Motion](https://motion.dev) (animações) · [Lenis](https://lenis.darkroom.engineering) (smooth scroll)

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist para deploy
```

## Onde editar

| O quê | Arquivo |
|---|---|
| **Todos os textos** (sobre, experiências, projetos, redes, orçamento) | `src/data/content.js` |
| Cores / tokens do guia de design | topo de `src/index.css` (`:root`) |
| Currículo (botão "Ver currículo") | `public/documents/` + campo `cvUrl` em `content.js` |
| Foto do hero | `public/images/gustavo.webp` |
| Ícones das stacks (WebP) | `public/icons/` |
| Imagens dos projetos | `public/images/projetos/` + campo `image` em `content.js` |

## Seções

Loader → Hero → Sobre mim → Stacks → Experiência → Projetos (scroll horizontal) → Contato → Orçamento (envia via WhatsApp ou email)

## Movimento

| Efeito | Onde |
|---|---|
| Loader com contador + cortina | `Loader.jsx` |
| Cursor customizado com rótulos (`data-cursor="Texto"` em qualquer elemento) | `Cursor.jsx` |
| Botões magnéticos | `Magnetic.jsx` |
| Marquee que acelera/inverte/inclina com o scroll | `Marquee.jsx` |
| Traços desenhados à mão (sublinhado, círculo, seta) | `Scribble.jsx` |
| Selos giratórios | `Sticker.jsx` |
| Ícones arrastáveis com mola | `Stacks.jsx` |
| Cartões empilhados no scroll | `Experience.jsx` |
| Cards que inclinam com a velocidade do scroll | `Projects.jsx` |

Ícones: [devicon](https://devicon.dev) e [Lobe Icons](https://lobehub.com/icons), convertidos para WebP.
