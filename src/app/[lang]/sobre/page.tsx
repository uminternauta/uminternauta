import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contagem, dicionario, ehIdioma } from "@/i18n/dicionarios";
import { alternativas, rota } from "@/i18n/rotas";
import { numeros } from "@/lib/consultas";
import { site } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!ehIdioma(lang)) return {};
  const t = dicionario(lang);
  return {
    title: t.sobre.titulo,
    description: t.sobre.apoio,
    alternates: { canonical: rota(lang, "sobre"), languages: alternativas("sobre") },
  };
}

export default async function Sobre({ params }: Props) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  const t = dicionario(lang);
  const n = numeros();

  return (
    <>
      <section className="pagina-topo" aria-labelledby="titulo-sobre">
        <h1 id="titulo-sobre">{t.sobre.titulo}</h1>
        <p className="pagina-topo__apoio">{t.sobre.apoio}</p>
      </section>

      <section className="texto-corrido" aria-labelledby="titulo-projeto">
        <h2 id="titulo-projeto">{t.sobre.projetoTitulo}</h2>
        <div className="texto-corrido__corpo">
          {t.sobre.projeto.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="texto-corrido__destaque">
            {contagem(t, "jingles", n.jingles)}, {contagem(t, "candidatos", n.candidatos)},{" "}
            {contagem(t, "eleicoes", n.eleicoes)}, {contagem(t, "paises", n.paises)}.
          </p>
        </div>
      </section>

      <section className="texto-corrido" aria-labelledby="titulo-criterios">
        <h2 id="titulo-criterios">{t.sobre.criteriosTitulo}</h2>
        <ul className="texto-corrido__corpo lista-simples">
          {t.sobre.criterios.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <section className="texto-corrido" aria-labelledby="titulo-direitos">
        <h2 id="titulo-direitos">{t.sobre.direitosTitulo}</h2>
        <div className="texto-corrido__corpo">
          {site.emailContato ? (
            <p>
              {t.sobre.direitos} <a href={`mailto:${site.emailContato}`}>{site.emailContato}</a>.
            </p>
          ) : (
            <p>
              {t.sobre.direitosSemEmail}{" "}
              <a href={site.youtube} target="_blank" rel="noopener noreferrer">
                @UIAcervista
              </a>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
