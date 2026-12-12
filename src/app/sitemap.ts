import type { MetadataRoute } from "next";
import { idiomas } from "@/i18n/dicionarios";
import { alternativas } from "@/i18n/rotas";
import { paises } from "@/lib/consultas";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const caminhos: string[][] = [[], ["paises"], ["acervo"], ["sobre"], ["privacidade"]];
  for (const p of paises) {
    caminhos.push(["paises", p.slug]);
    for (const e of p.eleicoes) caminhos.push(["paises", p.slug, e.slug]);
  }

  return caminhos.flatMap((partes) => {
    const langs = alternativas(...partes);
    const absolutos = Object.fromEntries(Object.entries(langs).map(([k, v]) => [k, `${site.url}${v}`]));
    return idiomas.map((i) => ({
      url: `${site.url}/${[i, ...partes].join("/")}`,
      alternates: { languages: absolutos },
    }));
  });
}
