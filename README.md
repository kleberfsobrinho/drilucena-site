# Dri Lucena — Vitrine

Site estático em Astro + Tailwind para a doceria Dri Lucena.

## Desenvolvimento

```bash
npm install
npm run dev          # http://localhost:4321
npm test             # rodar testes (Vitest)
npm run build        # build de produção em dist/
```

## Deploy

Push para a branch `main` no GitHub aciona deploy automático na Vercel.

## Atualizar conteúdo

- **Produtos / preços**: editar `src/data/produtos.json`
- **Fotos de produtos**: jogar em `public/img/produtos/` e referenciar em `produtos.json`
- **Galeria**: `src/data/galeria.json` + `public/img/galeria/`
- **Depoimentos**: `src/data/depoimentos.json`
- **Config global** (WhatsApp, cidade, Instagram): `src/data/site.json`

## Itens pendentes antes do go-live

Ver `docs/superpowers/specs/2026-05-28-vitrine-dri-lucena-design.md` seção
"Itens a confirmar com a Dri".
