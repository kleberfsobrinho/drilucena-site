# Imagens de Produtos

As imagens extraídas do `cardapio_temp.pdf` (prefixo `raw-`) são placeholders.
Antes do go-live:

1. Pedir à Dri os originais em alta resolução.
2. Renomear conforme `src/data/produtos.json` (ex: `trufinha-plana-1.jpg`).
3. Recomprimir para 1200px de largura máxima.

Para listar quais nomes o `produtos.json` espera:

```bash
node -e "const p=require('../../../src/data/produtos.json'); p.categorias.forEach(c=>c.produtos.forEach(pr=>pr.imagens.forEach(i=>console.log(i))))"
```
