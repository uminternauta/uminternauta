import Link from "next/link";
import type { Idioma } from "@/data/tipos";
import { dicionario, idiomas } from "@/i18n/dicionarios";
import { rota } from "@/i18n/rotas";
import { site } from "@/lib/site";
import { TrocaIdioma } from "./TrocaIdioma";

export function Cabecalho({ idioma }: { idioma: Idioma }) {
  const t = dicionario(idioma);
  return (
    <header className="cabecalho">
      <Link href={rota(idioma)} className="marca" translate="no">
        {site.nome}
      </Link>
      <nav aria-label={t.nav.principal} className="cabecalho__nav">
        <Link href={rota(idioma, "paises")}>{t.nav.mapa}</Link>
        <Link href={rota(idioma, "acervo")}>{t.nav.acervo}</Link>
        <Link href={rota(idioma, "sobre")}>{t.nav.sobre}</Link>
        <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="cabecalho__externo">
          {t.nav.youtube}
        </a>
      </nav>
      <TrocaIdioma
        atual={idioma}
        rotulo={t.nav.idioma}
        opcoes={idiomas.map((i) => ({ idioma: i, nome: dicionario(i).nomeIdioma }))}
      />
    </header>
  );
}
