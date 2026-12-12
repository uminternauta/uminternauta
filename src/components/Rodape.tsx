import Link from "next/link";
import type { Idioma } from "@/data/tipos";
import { dicionario } from "@/i18n/dicionarios";
import { rota } from "@/i18n/rotas";
import { site } from "@/lib/site";

export function Rodape({ idioma }: { idioma: Idioma }) {
  const t = dicionario(idioma);
  return (
    <footer className="rodape">
      <div className="rodape__linhas">
        <p>{t.rodape.direitos}</p>
        <ul className="rodape__links">
          <li>
            <Link href={rota(idioma, "sobre")}>{t.rodape.sobre}</Link>
          </li>
          <li>
            <Link href={rota(idioma, "privacidade")}>{t.rodape.privacidade}</Link>
          </li>
          <li>
            <a href={site.youtube} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </li>
        </ul>
        <p className="rodape__fonte">
          <a href="https://www.geoboundaries.org" target="_blank" rel="noopener noreferrer">
            {t.rodape.fonteMapa}
          </a>
        </p>
      </div>
      <p className="rodape__marca" aria-hidden="true" translate="no">
        {site.nome}
      </p>
    </footer>
  );
}
