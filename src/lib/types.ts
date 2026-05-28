export interface VarianteProduto {
  tamanho: string;
  preco: number;
}

export interface Produto {
  id: string;
  nome: string;
  preco?: number;
  variantes?: VarianteProduto[];
  imagens: string[];
  descricao?: string;
}

export interface Categoria {
  id: string;
  nome: string;
  ordem: number;
  produtos: Produto[];
}

export interface Cardapio {
  categorias: Categoria[];
}

export interface TemaGaleria {
  id: string;
  nome: string;
  capa: string;
  fotos: string[];
}

export interface Galeria {
  temas: TemaGaleria[];
}

export interface Depoimento {
  nome: string;
  texto: string;
  evento: string;
  foto?: string;
}

export interface SiteConfig {
  whatsapp: string;
  mensagemPadrao: string;
  instagram: string;
  cidade: string;
  regioesEntrega: string[];
  antecedenciaMinimaDias: number;
}
