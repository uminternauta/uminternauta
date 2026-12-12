"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Idioma } from "@/data/tipos";

/** Troca o idioma mantendo a mesma página. */
export function TrocaIdioma({
  atual,
  rotulo,
  opcoes,
}: {
  atual: Idioma;
  rotulo: string;
  opcoes: { idioma: Idioma; nome: string }[];
}) {
  const caminho = usePathname() ?? `/${atual}`;
  const resto = caminho.split("/").slice(2).join("/");

  return (
    <nav aria-label={rotulo} className="idiomas">
      <ul>
        {opcoes.map((o) => (
          <li key={o.idioma}>
            <Link
              href={resto ? `/${o.idioma}/${resto}` : `/${o.idioma}`}
              hrefLang={o.idioma}
              lang={o.idioma}
              aria-current={o.idioma === atual ? "true" : undefined}
              title={o.nome}
              className="idiomas__link"
            >
              {o.idioma.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
