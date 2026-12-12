import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LinhaDoTempo } from "@/components/LinhaDoTempo";
import { MapaAcervo } from "@/components/mapa/MapaAcervo";
import { Silhueta } from "@/components/mapa/Silhueta";
import { contagem, dicionario, ehIdioma } from "@/i18n/dicionarios";
import { alternativas, rota } from "@/i18n/rotas";
import { itensDoPais, paises } from "@/lib/consultas";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!ehIdioma(lang)) return {};
  const t = dicionario(lang);
  return {
    title: t.mapa.titulo,
    description: t.mapa.apoio,
    alternates: { canonical: rota(lang, "paises"), languages: alternativas("paises") },
  };
}

export default async function Paises({ params }: Props) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  const t = dicionario(lang);
  const ordenados = paises.toSorted((a, b) => itensDoPais(b) - itensDoPais(a));

  return (
    <>
      <section className="pagina-topo" aria-labelledby="titulo-mapa">
        <h1 id="titulo-mapa">{t.mapa.titulo}</h1>
        <p className="pagina-topo__apoio">{t.mapa.apoio}</p>
      </section>

      <MapaAcervo idioma={lang} titulo={t.mapa.titulo} className="mapa--grande" />

      <section className="secao" aria-labelledby="titulo-paises">
        <h2 id="titulo-paises">{t.mapa.listaTitulo}</h2>
        <ul className="lista-paises">
          {ordenados.map((p) => {
            const itens = itensDoPais(p);
            return (
              <li key={p.slug}>
                <Link href={rota(lang, "paises", p.slug)} className={itens ? "pais-linha" : "pais-linha pais-linha--previsto"}>
                  <Silhueta iso={p.iso} className="pais-linha__forma" />
                  <span className="pais-linha__nome">{p.nome[lang]}</span>
                  <span className="pais-linha__dados">
                    {itens
                      ? `${contagem(t, "eleicoes", p.eleicoes.length)}, ${contagem(t, "jingles", itens)}`
                      : t.mapa.semMaterial}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="secao" aria-labelledby="titulo-linha">
        <h2 id="titulo-linha">{t.mapa.linhaTitulo}</h2>
        <p className="secao__apoio">{t.mapa.linhaTexto}</p>
        <LinhaDoTempo idioma={lang} rotuloSemMaterial={t.mapa.semMaterial} />
      </section>
    </>
  );
}
