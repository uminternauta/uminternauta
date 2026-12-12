import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BuscaAcervo } from "@/components/BuscaAcervo";
import { dicionario, ehIdioma } from "@/i18n/dicionarios";
import { alternativas, rota } from "@/i18n/rotas";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!ehIdioma(lang)) return {};
  const t = dicionario(lang);
  return {
    title: t.acervo.titulo,
    description: t.acervo.apoio,
    alternates: { canonical: rota(lang, "acervo"), languages: alternativas("acervo") },
  };
}

export default async function Acervo({ params }: Props) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  const t = dicionario(lang);

  return (
    <>
      <section className="pagina-topo" aria-labelledby="titulo-acervo">
        <h1 id="titulo-acervo">{t.acervo.titulo}</h1>
        <p className="pagina-topo__apoio">{t.acervo.apoio}</p>
      </section>
      <section className="secao secao--colada">
        <BuscaAcervo
          rotulos={{
            busca: t.acervo.busca,
            buscaExemplo: t.acervo.buscaExemplo,
            filtroPais: t.acervo.filtroPais,
            filtroTodos: t.acervo.filtroTodos,
            resultadoUm: t.acervo.resultadoUm,
            resultadoVarios: t.acervo.resultadoVarios,
            nenhum: t.acervo.nenhum,
            limpar: t.acervo.limpar,
            tocar: t.player.tocar,
            pausar: t.player.pausar,
            notas: t.notas,
          }}
        />
      </section>
    </>
  );
}
