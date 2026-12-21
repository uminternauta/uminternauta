/**
 * Modelo de dados do acervo.
 * Vocabulário explicado em docs/GLOSSARIO.md.
 */

export type Idioma = "pt" | "en" | "es";

/** Texto traduzido nos três idiomas do site. */
export type Traduzido = Record<Idioma, string>;

export type TipoItem = "jingle" | "imagem" | "documento" | "video";

/** Observação curta sobre uma versão do item (traduzida em src/i18n). */
export type NotaItem = "versao-rara" | "ao-vivo" | "versao-curta" | "versao-completa" | "versao-2";

export interface Item {
  /** Identificador único e estável: pais-eleicao-arquivo */
  id: string;
  tipo: TipoItem;
  /** Título original (no idioma da campanha). */
  titulo: string;
  /** Caminho público do arquivo, a partir de /public. */
  arquivo: string;
  nota?: NotaItem;
  /** Intérprete ou autor, quando conhecido. */
  autoria?: string;
}

export interface Candidato {
  slug: string;
  nome: string;
  /** Partido ou coligação, como aparecia na campanha. */
  partido: string;
  itens: Item[];
}

export type TipoEleicao = "presidencial" | "legislativa" | "plebiscito" | "parlamentar";

export interface Eleicao {
  /** Parte da URL: 1989, 1999-2000, plebiscito-1988 */
  slug: string;
  /** Ano usado para ordenar e posicionar na linha do tempo. */
  ano: number;
  /** Como o ano aparece na tela: "1989", "1999–2000". */
  rotulo: string;
  tipo: TipoEleicao;
  candidatos: Candidato[];
}

export interface Pais {
  slug: string;
  /** Código ISO 3166-1 alfa-3 (ARG, CHL, BRA...), usado para achar o país no mapa. */
  iso: string;
  nome: Traduzido;
  /** Eleições com material publicado. */
  eleicoes: Eleicao[];
  /** Eleições previstas, ainda sem material. */
  previstas: { slug: string; ano: number; rotulo: string; tipo: TipoEleicao }[];
}
