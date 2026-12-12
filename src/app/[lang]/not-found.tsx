"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dicionario, ehIdioma, idiomaPadrao } from "@/i18n/dicionarios";

// not-found não recebe params; o idioma vem do endereço.
export default function NaoEncontrado() {
  const primeiro = (usePathname() ?? "").split("/")[1] ?? "";
  const idioma = ehIdioma(primeiro) ? primeiro : idiomaPadrao;
  const t = dicionario(idioma).naoEncontrado;
  return (
    <section className="pagina-topo pagina-topo--erro" aria-labelledby="titulo-404">
      <p className="erro-codigo" aria-hidden="true">
        404
      </p>
      <h1 id="titulo-404">{t.titulo}</h1>
      <p className="pagina-topo__apoio">{t.texto}</p>
      <Link href={`/${idioma}/paises`} className="botao botao--primario">
        {t.acao}
      </Link>
    </section>
  );
}
