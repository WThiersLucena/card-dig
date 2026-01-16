/**
 * Interface para representar um item do cardápio
 */
export interface ItemCardapio {
  id: string;
  nome: string;
  descricao: string;
  preco?: number;
  ingredientes: string[];
  imagem?: string;
}

/**
 * Interface para representar um tipo de cardápio
 */
export interface TipoCardapio {
  id: string;
  nome: string;
  rota: string;
  logo: string;
  imagem: string;
  corPrimaria: string;
  corSecundaria: string;
  corDestaque: string;
  items: ItemCardapio[];
}
