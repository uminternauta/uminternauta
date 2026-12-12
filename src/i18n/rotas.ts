import type { Idioma } from "@/data/tipos";
import { idiomas } from "./dicionarios";

/** Monta um caminho dentro do idioma: rota("pt", "paises", "chile") → /pt/paises/chile */
export function rota(idioma: Idioma, ...partes: string[]): string {
  const resto = partes.filter(Boolean).join("/");
  return resto ? `/${idioma}/${resto}` : `/${idioma}`;
}

/** Endereços da mesma página nos três idiomas, para as tags hreflang. */
export function alternativas(...partes: string[]) {
  const languages: Record<string, string> = {};
  for (const i of idiomas) languages[i === "pt" ? "pt-BR" : i] = rota(i, ...partes);
  languages["x-default"] = rota("pt", ...partes);
  return languages;
}
