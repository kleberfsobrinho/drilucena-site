# Vitrine Dri Lucena — Design Spec

**Data**: 2026-05-28
**Autor**: Kleber Sobrinho
**Status**: Aprovado para implementação

## Contexto

Dri Lucena é doceira/boleira (sobrinha de Kleber) com presença consolidada via Instagram (~2 mil seguidores) e cidade de atuação local. Hoje os pedidos chegam por boca a boca e WhatsApp, com link na bio do Instagram apontando para conversa de orçamento. Existe um cardápio em PDF (Canva, 8 páginas) com fotos e preços de ~24 categorias de produtos.

O atual fluxo tem dois gargalos:
1. **Atração de novos clientes** — quem busca "doceira em [cidade]" no Google não encontra; o Instagram é descoberto principalmente por indicação.
2. **Profissionalização da apresentação** — o cardápio PDF é estático, pesa 8 MB, é difícil de navegar no celular e não transmite o nível artesanal do trabalho.

## Objetivo

Criar uma **vitrine web profissional** que:
- Capture buscas locais ("doceira", "bolo decorado", "festa infantil [cidade]")
- Funcione como destino de conversão para o tráfego do Instagram
- Apresente o portfólio com qualidade visual condizente com o trabalho
- Direcione contatos qualificados ao WhatsApp (mantendo o fluxo de atendimento atual)

**Fora do escopo (fase 1):** sistema de pedidos online, pagamento, CMS para a Dri editar, login, blog. Esses ficam para fase 2, após validação de fluxo de aquisição.

## Critérios de sucesso

- Site no ar em domínio próprio (ex: `drilucena.com.br`) com HTTPS
- Lighthouse mobile **≥ 90** em Performance, SEO e Acessibilidade
- Cardápio completo (24 categorias atuais) navegável em < 3 toques
- Cada produto/galeria com CTA direto para WhatsApp com mensagem pré-preenchida identificando o item
- JSON-LD `LocalBusiness` válido para aparecer em buscas locais do Google

## Arquitetura

Site **100% estático** gerado em build:

```
Conteúdo (JSON/MD)  ─┐
                     ├─► Astro build ─► HTML/CSS/JS otimizados ─► Vercel CDN
Imagens (public/)   ─┘                        │
                                              └─► WebP/AVIF + srcset responsivo
```

**Stack confirmada:**
- **Framework**: Astro (HTML estático, zero JS por padrão)
- **Estilo**: Tailwind CSS
- **Hospedagem**: Vercel (deploy automático em push para `main`)
- **Domínio**: registrado no Registro.br, apontado para Vercel
- **Versionamento**: GitHub
- **Analytics**: Vercel Analytics (sem cookies)

**Por que essa stack:**
- Astro entrega HTML puro — performance imbatível para vitrine com muitas imagens
- Tailwind acelera estilização sem CSS bagunçado
- Vercel grátis cobre o caso de uso e tem preview deploys por branch
- Manutenção via `git push` se encaixa no perfil do mantenedor (desenvolvedor)
- Evolução para fase 2 (pedidos) não exige troca de stack — Astro suporta endpoints/forms

## Estrutura de páginas

| Rota | Propósito | Componentes principais |
|---|---|---|
| `/` | Conversão imediata de quem vem do Instagram | `Hero`, atalhos categoria, 3-4 produtos destaque, depoimentos curtos, CTA WhatsApp |
| `/cardapio` | Vitrine completa de produtos com preços | `CategoriaSecao` × N + `ProdutoCard` × N |
| `/galeria` | Inspiração por tema de festa | `TemaCard` (grid) + `Lightbox` |
| `/sobre` | Construir confiança e conexão | Bio + foto da Dri + `DepoimentoCard` × N |
| `/contato` | FAQ, atendimento, prova de localidade | `FAQItem`, mapa de atuação, dados de contato |

**Globais (todas as páginas):** `Header`, `Footer`, `BotaoWhatsAppFlutuante`.

## Modelagem de dados

Toda fonte de dados é versionada em arquivos no repositório. Edição = editar arquivo + `git push` → deploy em ~30s.

**`src/data/produtos.json`** — catálogo:
```json
{
  "categorias": [
    {
      "id": "trufinhas",
      "nome": "Trufinhas",
      "ordem": 1,
      "produtos": [
        {
          "id": "trufinha-plana",
          "nome": "Trufinha Plana",
          "preco": 5.90,
          "imagens": ["trufinha-plana-1.jpg", "trufinha-plana-2.jpg"],
          "descricao": "Trufa achatada com decoração temática"
        }
      ]
    }
  ]
}
```

**Variantes de tamanho** (ex: Biscoitos P/M/G): produtos com tamanhos diferentes usam o campo opcional `variantes` no lugar de `preco`:
```json
{
  "id": "biscoitos",
  "nome": "Biscoitos",
  "variantes": [
    { "tamanho": "P", "preco": 15.00 },
    { "tamanho": "M", "preco": 20.00 },
    { "tamanho": "G", "preco": 25.00 }
  ],
  "imagens": ["biscoitos-1.jpg"]
}
```
O `ProdutoCard` exibe a faixa ("a partir de R$ 15") ou as três opções, dependendo do produto.

**`src/data/galeria.json`** — trabalhos por tema:
```json
{
  "temas": [
    {
      "id": "fundo-do-mar",
      "nome": "Fundo do Mar",
      "capa": "fundo-do-mar-capa.jpg",
      "fotos": ["sereia-1.jpg", "cavalo-marinho.jpg"]
    }
  ]
}
```

**`src/data/depoimentos.json`** — prova social:
```json
[
  {
    "nome": "Mariana S.",
    "texto": "O bolo da Maju ficou perfeito, exatamente como pedi.",
    "evento": "Aniversário 4 anos",
    "foto": "mariana.jpg"
  }
]
```

**`src/data/site.json`** — configuração global:
```json
{
  "whatsapp": "55XXXXXXXXXXX",
  "mensagemPadrao": "Olá Dri! Vim pelo site e gostaria de um orçamento.",
  "instagram": "drilucena",
  "cidade": "[a preencher]",
  "regioesEntrega": ["[a preencher]"],
  "antecedenciaMinimaDias": 7
}
```

**Categorias do cardápio (do PDF, ordem definida):**

| # | Categoria | Preço (R$) |
|---|---|---|
| 1 | Doces - Leite Ninho | 5,50 |
| 2 | Trufinha Plana | 5,90 |
| 3 | Trufinha 2D | 8,90 |
| 4 | Trufinha 3D | 12,00 |
| 5 | Trufinha Minibolo | 7,50 |
| 6 | Bolo de Andar | 30,00 |
| 7 | Pão de Mel Quadrado | 20,00 |
| 8 | Pão de Mel 2D | 17,90 |
| 9 | Pão de Mel 3D | 25,00 |
| 10 | Cilindro | 40,00 |
| 11 | Cubinho | 16,90 |
| 12 | Cupcake 2D | 15,00 |
| 13 | Cupcake 3D | 25,00 |
| 14 | Cone 2D | 12,00 |
| 15 | Cone 3D | 15,00 |
| 16 | Cakepop 2D | 14,00 |
| 17 | Cakepop 3D | 18,00 |
| 18 | Cakepop Banhado | 9,90 |
| 19 | Maçã Banhada | 10,00 |
| 20 | Maçã Decorada | 18,00 |
| 21 | Pirulito Pequeno | 13,00 |
| 22 | Pirulito Grande | 18,00 |
| 23 | Moldura | 19,90 |
| 24 | Biscoitos (P / M / G) | 15 / 20 / 25 |

**Imagens:** ficam em `public/img/produtos/`, `public/img/galeria/`, `public/img/depoimentos/`. O componente `<Image>` do Astro gera WebP/AVIF e srcset responsivo automaticamente.

## Componentes

| Componente | Onde usa | Responsabilidade |
|---|---|---|
| `Header` | Todas | Logo + nav (Cardápio/Galeria/Sobre/Contato) + ícone Instagram |
| `Footer` | Todas | Links rápidos, contato, Instagram, cidade |
| `BotaoWhatsAppFlutuante` | Todas | Fixo bottom-right; abre WhatsApp com mensagem padrão |
| `Hero` | `/` | Foto grande + título serifa + 2 CTAs (cardápio / WhatsApp) |
| `CategoriaSecao` | `/cardapio` | Título + grid de `ProdutoCard` |
| `ProdutoCard` | `/cardapio`, `/` | Foto, nome, preço, botão "Quero esse" → WhatsApp com mensagem específica do produto |
| `TemaCard` | `/galeria` | Foto de capa + nome do tema; clique abre `Lightbox` |
| `Lightbox` | `/galeria` | Modal navegável (setas, fechar com Esc) |
| `DepoimentoCard` | `/sobre` | Foto, nome, evento, texto |
| `FAQItem` | `/contato` | Pergunta/resposta colapsável |

**CTA WhatsApp inteligente** — todo botão "Quero esse" gera link da forma:
```
https://wa.me/55XXXXXXXXXXX?text=Olá Dri! Vi o "Trufinha 3D" (R$ 12,00) no site e queria orçamento.
```
A Dri já recebe a mensagem identificando o produto, sem precisar perguntar.

## UX e visual

**Direção estética (aprovada — opção D "Sofisticado & Versátil"):**
- Funciona para festa infantil **e** eventos sofisticados (15 anos, casamento)
- Base neutra deixa as fotos coloridas dos produtos serem protagonistas

**Paleta:**
- `#FAF5EF` (creme — fundo principal)
- `#F5EBE0` (off-white — fundo de seções)
- `#1A1A1A` (texto)
- `#D4A373` (acento terroso/dourado claro)
- `#B06880` (acento rosé)
- `#6B4423` (marrom suave — links, detalhes)

**Tipografia:**
- Títulos: serifa elegante (*Cormorant Garamond* ou *Playfair Display*)
- Corpo: sans-serif limpa (*Inter*)

**Princípios de UX:**
- **Mobile-first** — público vem do Instagram (~80% mobile)
- Fotos grandes, não miniaturas — o produto é visual
- Preços visíveis (qualifica lead, gera confiança)
- Botão WhatsApp em todo scroll
- Lazy loading nas imagens
- Sem formulário com banco — contato sempre via WhatsApp

## SEO local

- `<title>` e `<meta description>` únicos por página, com cidade no `/` e `/contato`
- **JSON-LD `LocalBusiness`** em `/contato` com endereço/cidade, telefone, Instagram, horário
- `sitemap.xml` e `robots.txt` gerados pelo Astro
- URLs limpas (ex: `/galeria/fundo-do-mar`)
- **Open Graph** por página — preview rico ao compartilhar no WhatsApp/Instagram
- Texto alternativo descritivo em todas as imagens (inclui produto + tema quando aplicável)

## Performance

- Astro = HTML puro entregue, sem hidratação por padrão
- Imagens em WebP/AVIF + srcset responsivo (componente `<Image>` do Astro)
- Lazy loading nativo em imagens fora do viewport inicial
- JS somente onde necessário (lightbox, botão WhatsApp) — carregamento parcial
- Meta: **Lighthouse mobile ≥ 90** em Performance, SEO e Acessibilidade

## Acessibilidade

- Contraste mínimo WCAG AA
- Navegação por teclado em todos os controles interativos
- `alt` em todas as imagens
- HTML semântico (`<nav>`, `<main>`, `<section>`, `<article>`)

## Deploy e infraestrutura

- **Repositório**: GitHub
- **Hospedagem**: Vercel (free tier) conectado ao repo
  - Branch `main` → produção
  - Outras branches → preview deploys automáticos
- **Domínio**: `drilucena.com.br` (ou similar) registrado no Registro.br, apontado para Vercel via CNAME/A record
- **HTTPS**: automático (Vercel + Let's Encrypt)
- **Analytics**: Vercel Analytics — visitas, páginas mais vistas, sem cookies

## Manutenção

- **Quem mantém**: Kleber (sobrinho)
- **Fluxo de atualização**: editar JSON ou adicionar imagem → `git push` → deploy automático em ~30s
- **Adicionar produto novo**: 1) jogar foto em `public/img/produtos/`; 2) acrescentar entrada em `produtos.json`; 3) commit + push
- **Ajustar preço**: editar `preco` no JSON, commit
- **Backup**: o git é o backup — histórico completo + rollback fácil

## Fora do escopo (fase 1)

Explicitamente NÃO entram nesta entrega:
- Sistema de pedidos online / carrinho de compras
- Pagamento online (Pix / cartão)
- Painel CMS para a Dri editar sozinha
- Login / área do cliente
- Blog / receitas / conteúdo editorial
- Múltiplos idiomas

Esses ficam para uma fase 2, decidida após validar tráfego e conversão da fase 1.

## Riscos e mitigações

| Risco | Mitigação |
|---|---|
| Fotos do PDF têm qualidade variável | Pedir à Dri originais em alta resolução; usar as do PDF como placeholder inicial |
| SEO local depende de Google My Business | Sugerir criar/atualizar perfil GMB em paralelo (fora do escopo do site, mas reforça) |
| Cliente do Instagram não troca de canal facilmente | Garantir botão WhatsApp sempre visível; CTA "Ver no Instagram" no Footer |
| Preços do PDF podem estar desatualizados | Confirmar tabela com a Dri antes do go-live |

## Itens a confirmar com a Dri antes do go-live

- Cidade(s) de atendimento e regiões de entrega
- Número do WhatsApp (formato internacional)
- Antecedência mínima para encomenda (assumido 7 dias — confirmar)
- Formas de pagamento aceitas
- Foto pessoal para a página `/sobre`
- Texto bio para `/sobre`
- 3-5 depoimentos de clientes (texto + nome + evento)
- Originais em alta resolução das fotos do cardápio
