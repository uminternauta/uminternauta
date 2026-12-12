import { acervo } from "@/data/acervo";
import type { Candidato, Eleicao, Idioma, Item, Pais } from "@/data/tipos";

/** Faixa pronta para o player: o item com o contexto de onde ele vem. */
export interface Faixa {
  id: string;
  titulo: string;
  arquivo: string;
  nota?: Item["nota"];
  autoria?: string;
  candidato: string;
  partido: string;
  pais: string;
  paisNome: string;
  eleicao: string;
  eleicaoRotulo: string;
  ano: number;
}

// Índices montados uma vez, na carga do módulo (o acervo é estático).
const porSlug = new Map<string, Pais>(acervo.map((p) => [p.slug, p]));
const porIso = new Map<string, Pais>(acervo.map((p) => [p.iso, p]));

export const paises = acervo;

export function paisPorSlug(slug: string): Pais | undefined {
  return porSlug.get(slug);
}

export function paisPorIso(iso: string): Pais | undefined {
  return porIso.get(iso);
}

export function eleicaoPorSlug(pais: Pais, slug: string): Eleicao | undefined {
  return pais.eleicoes.find((e) => e.slug === slug);
}

export function itensDaEleicao(eleicao: Eleicao): number {
  let total = 0;
  for (const c of eleicao.candidatos) total += c.itens.length;
  return total;
}

export function itensDoPais(pais: Pais): number {
  let total = 0;
  for (const e of pais.eleicoes) total += itensDaEleicao(e);
  return total;
}

export function paraFaixa(item: Item, c: Candidato, e: Eleicao, p: Pais, idioma: Idioma): Faixa {
  return {
    id: item.id,
    titulo: item.titulo,
    arquivo: item.arquivo,
    nota: item.nota,
    autoria: item.autoria,
    candidato: c.nome,
    partido: c.partido,
    pais: p.slug,
    paisNome: p.nome[idioma],
    eleicao: e.slug,
    eleicaoRotulo: e.rotulo,
    ano: e.ano,
  };
}

export function faixasDaEleicao(p: Pais, e: Eleicao, idioma: Idioma): Faixa[] {
  return e.candidatos.flatMap((c) =>
    c.itens.filter((i) => i.tipo === "jingle").map((i) => paraFaixa(i, c, e, p, idioma)),
  );
}

/** Todas as faixas do acervo, em ordem de ano. */
export function todasAsFaixas(idioma: Idioma): Faixa[] {
  return acervo
    .flatMap((p) => p.eleicoes.flatMap((e) => faixasDaEleicao(p, e, idioma)))
    .toSorted((a, b) => a.ano - b.ano || a.paisNome.localeCompare(b.paisNome));
}

export interface Numeros {
  jingles: number;
  candidatos: number;
  eleicoes: number;
  paises: number;
}

export function numeros(): Numeros {
  const candidatos = new Set<string>();
  let jingles = 0;
  let eleicoes = 0;
  const comMaterial = new Set<string>();
  for (const p of acervo) {
    for (const e of p.eleicoes) {
      eleicoes++;
      for (const c of e.candidatos) {
        candidatos.add(`${p.slug}/${c.slug}`);
        for (const i of c.itens) {
          if (i.tipo === "jingle") {
            jingles++;
            comMaterial.add(p.slug);
          }
        }
      }
    }
  }
  return { jingles, candidatos: candidatos.size, eleicoes, paises: comMaterial.size };
}

/** Ano de cada eleição, com e sem material, para a linha do tempo. */
export interface Marco {
  pais: string;
  slug: string;
  ano: number;
  rotulo: string;
  itens: number;
}

export function marcosDoPais(p: Pais): Marco[] {
  const comMaterial = p.eleicoes.map((e) => ({
    pais: p.slug,
    slug: e.slug,
    ano: e.ano,
    rotulo: e.rotulo,
    itens: itensDaEleicao(e),
  }));
  const semMaterial = p.previstas.map((e) => ({ pais: p.slug, slug: e.slug, ano: e.ano, rotulo: e.rotulo, itens: 0 }));
  return [...comMaterial, ...semMaterial].toSorted((a, b) => a.ano - b.ano);
}

export const ANO_INICIAL = 1978;
export const ANO_FINAL = 2028;
