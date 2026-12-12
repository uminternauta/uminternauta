import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dicionario, ehIdioma } from "@/i18n/dicionarios";
import { alternativas, rota } from "@/i18n/rotas";
import { site } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!ehIdioma(lang)) return {};
  const t = dicionario(lang);
  return {
    title: t.privacidade.titulo,
    description: t.privacidade.apoio,
    alternates: { canonical: rota(lang, "privacidade"), languages: alternativas("privacidade") },
  };
}

export default async function Privacidade({ params }: Props) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  const t = dicionario(lang);
  const data = new Date(`${site.privacidadeAtualizada}T12:00:00Z`).toLocaleDateString(t.htmlLang, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <>
      <section className="pagina-topo" aria-labelledby="titulo-privacidade">
        <h1 id="titulo-privacidade">{t.privacidade.titulo}</h1>
        <p className="pagina-topo__apoio">{t.privacidade.apoio}</p>
        <p className="pagina-topo__data">
          {t.privacidade.atualizado} <time dateTime={site.privacidadeAtualizada}>{data}</time>
        </p>
      </section>
      {t.privacidade.secoes.map((s, i) => (
        <section key={s.titulo} className="texto-corrido" aria-labelledby={`priv-${i}`}>
          <h2 id={`priv-${i}`}>{s.titulo}</h2>
          <div className="texto-corrido__corpo">
            <p>{s.texto}</p>
          </div>
        </section>
      ))}
    </>
  );
}
