import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Silhueta } from "@/components/mapa/Silhueta";
import { BotaoOuvirTudo } from "@/components/player/Botoes";
import { FaixasDaEleicao, type GrupoCandidato } from "@/components/player/FaixasDaEleicao";
import type { Eleicao, Idioma } from "@/data/tipos";
import { dicionario, ehIdioma } from "@/i18n/dicionarios";
import { alternativas, rota } from "@/i18n/rotas";
import { eleicaoPorSlug, paisPorSlug, paises, paraFaixa } from "@/lib/consultas";

type Props = { params: Promise<{ lang: string; pais: string; eleicao: string }> };

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { pais: string } }) {
  const pais = paises.find((p) => p.slug === params.pais);
  return (pais?.eleicoes ?? []).map((e) => ({ eleicao: e.slug }));
}

function tituloEleicao(e: Eleicao, idioma: Idioma): string {
  const t = dicionario(idioma).eleicao;
    const prefixo =
    e.tipo === "presidencial"
      ? t.tituloPresidencial
      : e.tipo === "legislativa"
        ? t.tituloLegislativa
        : e.tipo === "parlamentar"
          ? t.tituloParlamentar
          : t.tituloPlebiscito;
  return `${prefixo} ${e.rotulo}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, pais: ps, eleicao: es } = await params;
  const pais = paisPorSlug(ps);
  const eleicao = pais && eleicaoPorSlug(pais, es);
  if (!ehIdioma(lang) || !pais || !eleicao) return {};
  const candidatos = eleicao.candidatos.map((c) => c.nome).join(", ");
  return {
    title: `${pais.nome[lang]}: ${tituloEleicao(eleicao, lang)}`,
    description: `${tituloEleicao(eleicao, lang)}, ${pais.nome[lang]}. ${candidatos}.`,
    alternates: {
      canonical: rota(lang, "paises", ps, es),
      languages: alternativas("paises", ps, es),
    },
  };
}

export default async function PaginaEleicao({ params }: Props) {
  const { lang, pais: ps, eleicao: es } = await params;
  const pais = paisPorSlug(ps);
  const eleicao = pais && eleicaoPorSlug(pais, es);
  if (!ehIdioma(lang) || !pais || !eleicao) notFound();
  const t = dicionario(lang);

  const grupos: GrupoCandidato[] = eleicao.candidatos.map((c) => ({
    slug: c.slug,
    nome: c.nome,
    partido: c.partido,
    faixas: c.itens.filter((i) => i.tipo === "jingle").map((i) => paraFaixa(i, c, eleicao, pais, lang)),
  }));

  const ordem = pais.eleicoes.toSorted((a, b) => a.ano - b.ano);
  const pos = ordem.findIndex((e) => e.slug === eleicao.slug);
  const anterior = ordem[pos - 1];
  const seguinte = ordem[pos + 1];

  return (
    <>
      <section className="eleicao-topo" aria-labelledby="titulo-eleicao">
        <div className="eleicao-topo__texto">
          <p className="trilha">
            <Link href={rota(lang, "paises")}>{t.nav.mapa}</Link>
            <span aria-hidden="true"> / </span>
            <Link href={rota(lang, "paises", pais.slug)}>{pais.nome[lang]}</Link>
          </p>
          <h1 id="titulo-eleicao" className="eleicao-topo__titulo">
            <span className="eleicao-topo__ano">{eleicao.rotulo}</span>
            <span className="eleicao-topo__nome">
              {pais.nome[lang]}, {t.tiposEleicao[eleicao.tipo].toLowerCase()}
            </span>
          </h1>
          <BotaoOuvirTudo faixas={grupos.flatMap((g) => g.faixas)} rotulo={t.eleicao.ouvirTudo} />
        </div>
        <Silhueta iso={pais.iso} className="eleicao-topo__forma" />
      </section>

      <section className="secao" aria-labelledby="titulo-candidatos">
        <h2 id="titulo-candidatos">{t.eleicao.candidatosTitulo}</h2>
        <FaixasDaEleicao grupos={grupos} rotulos={{ tocar: t.player.tocar, pausar: t.player.pausar, notas: t.notas }} />
      </section>

      <nav className="vizinhas" aria-label={t.eleicao.voltar}>
        {anterior ? (
          <Link href={rota(lang, "paises", pais.slug, anterior.slug)} className="vizinhas__link">
            {pais.nome[lang]} {anterior.rotulo}
          </Link>
        ) : (
          <span />
        )}
        <Link href={rota(lang, "paises", pais.slug)} className="vizinhas__link vizinhas__link--centro">
          {t.eleicao.voltar}
        </Link>
        {seguinte ? (
          <Link href={rota(lang, "paises", pais.slug, seguinte.slug)} className="vizinhas__link vizinhas__link--fim">
            {pais.nome[lang]} {seguinte.rotulo}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </>
  );
}
