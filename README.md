# Vértice — Landing page de alta conversão

Landing page de uma só ação: **agendar uma avaliação gratuita**. Construída como peça de portfólio — projeto real, não template.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion. Pronta para deploy na Vercel.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>.

```bash
npm run build && npm start   # build de produção
```

## Como trocar o conteúdo do produto

Quase tudo vive em **um arquivo**:

- **[`lib/content.ts`](lib/content.ts)** — todos os textos: headline, oferta, planos, depoimentos, FAQ, SEO, contato. Edite aqui para adaptar a página a outro produto. O CTA (`cta.label`) se repete em toda a página por design — mude num lugar só.

Para mudar a identidade visual:

- **[`tailwind.config.ts`](tailwind.config.ts)** — paleta de cores nomeadas (tokens) e escala tipográfica.
- **[`app/layout.tsx`](app/layout.tsx)** — fontes (`next/font`) e metadados de SEO / Open Graph.
- **[`app/opengraph-image.tsx`](app/opengraph-image.tsx)** — imagem de compartilhamento gerada em código (sem asset externo).

## Sistema de design

| Token | Hex | Papel |
|---|---|---|
| Ardósia | `#1F242A` | tinta / seções escuras |
| Névoa | `#F1EFE8` | fundo (papel) |
| Cume | `#2E5E5B` | teal alpino — marca |
| Crista | `#8FB3AD` | curvas de nível / hover |
| Areia | `#DAD0BD` | neutro quente |
| Alvorada | `#E0A24A` | ouro — só CTA e fio-assinatura |

- **Display:** Bricolage Grotesque · **Corpo:** Hanken Grotesk · **Instrumento (labels/números):** IBM Plex Mono.
- **Elemento-assinatura:** curvas de nível topográficas que desenham um vértice ([`components/Contours.tsx`](components/Contours.tsx)) + trilho de elevação no scroll ([`components/ScrollRail.tsx`](components/ScrollRail.tsx)).

## Formulário de captação

[`components/LeadForm.tsx`](components/LeadForm.tsx) tem validação client-side e estados de sucesso/erro. Por padrão faz um *mock* (`console.log` + delay). Para integrar de verdade, troque o trecho marcado com `── INTEGRAÇÃO ──` por um `POST` ao seu CRM / webhook / e-mail.

## Estrutura

```
app/
  layout.tsx            # fontes, metadados, OG/Twitter
  page.tsx              # composição das seções
  opengraph-image.tsx   # imagem social gerada em código
  globals.css           # base, tokens de componente, reduced-motion
components/              # um componente por seção + assinatura/form
lib/content.ts          # CONTEÚDO — ponto único de edição
```

## Qualidade

- Mobile-first (testado em ~375px), responsivo de verdade.
- HTML semântico, foco de teclado visível, `prefers-reduced-motion` respeitado, contraste AA, skip-link.
- SEO: `title`, meta description, Open Graph e Twitter card.
- Performance: `next/font` com `display: swap`, visuais em SVG/CSS (sem imagens pesadas), JS só onde há interação.

## Deploy

```bash
vercel
```

Sem variáveis de ambiente obrigatórias. Ajuste `seo.url` em `lib/content.ts` para o domínio final.
