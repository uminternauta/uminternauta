import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Silhueta } from "@/components/mapa/Silhueta";
import { contagem, dicionario, ehIdioma } from "@/i18n/dicionarios";
import { alternativas, rota } from "@/i18n/rotas";
import { itensDaEleicao, itensDoPais, paisPorSlug, paises } from "@/lib/consultas";

type Props = { params: Promise<{ lang: string; pais: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return paises.map((p) => ({ pais: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, pais: slug } = await params;
  const pais = paisPorSlug(slug);
  if (!ehIdioma(lang) || !pais) return {};
  const t = dicionario(lang);
  const nome = pais.nome[lang];
  return {
    title: `${nome}: ${t.home.colecoes.jingle.nome}`,
    description: `${t.home.colecoes.jingle.nome}, ${nome}. ${t.site.descricao}`,
    alternates: { canonical: rota(lang, "paises", slug), languages: alternativas("paises", slug) },
  };
}

export default async function PaginaPais({ params }: Props) {
  const { lang, pais: slug } = await params;
  const pais = paisPorSlug(slug);
  if (!ehIdioma(lang) || !pais) notFound();
  const t = dicionario(lang);
  const total = itensDoPais(pais);
  const eleicoes = pais.eleicoes.toSorted((a, b) => a.ano - b.ano);

  return (
    <>
      <section className="pais-topo" aria-labelledby="titulo-pais">
        <div className="pais-topo__texto">
          <p className="trilha">
            <Link href={rota(lang, "paises")}>{t.nav.mapa}</Link>
          </p>
          <h1 id="titulo-pais">{pais.nome[lang]}</h1>
          <p className="pais-topo__resumo">
            {total > 0
              ? `${contagem(t, "eleicoes", eleicoes.length)}, ${contagem(t, "jingles", total)}`
              : t.pais.vazio}
          </p>
        </div>
        <Silhueta iso={pais.iso} className={total > 0 ? "pais-topo__forma" : "pais-topo__forma pais-topo__forma--previsto"} />
      </section>

      {eleicoes.length > 0 ? (
        <section className="secao" aria-labelledby="titulo-eleicoes">
          <h2 id="titulo-eleicoes">{t.pais.eleicoesTitulo}</h2>
          <ul className="eleicoes">
            {eleicoes.map((e) => (
              <li key={e.slug}>
                <Link href={rota(lang, "paises", pais.slug, e.slug)} className="eleicao-linha">
                  <span className="eleicao-linha__ano">{e.rotulo}</span>
                  <span className="eleicao-linha__corpo">
                    <span className="eleicao-linha__tipo">{t.tiposEleicao[e.tipo]}</span>
                    <span className="eleicao-linha__candidatos">{e.candidatos.map((c) => c.nome).join(", ")}</span>
                  </span>
                  <span className="eleicao-linha__total">
                    {contagem(t, "jingles", itensDaEleicao(e))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {pais.previstas.length > 0 ? (
        <section className="secao secao--quieta" aria-labelledby="titulo-previstas">
          <h2 id="titulo-previstas">{t.pais.previstasTitulo}</h2>
          <p className="secao__apoio">{t.pais.previstasTexto}</p>
          <ul className="previstas">
            {pais.previstas
              .toSorted((a, b) => a.ano - b.ano)
              .map((e) => (
                <li key={e.slug} className="previstas__item">
                  <span className="previstas__ano">{e.rotulo}</span>
                  <span className="previstas__tipo">{t.tiposEleicao[e.tipo]}</span>
                </li>
              ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
