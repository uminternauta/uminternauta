import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Dial } from "@/components/Dial";
import { MapaAcervo } from "@/components/mapa/MapaAcervo";
import { BotaoAcaso } from "@/components/player/Botoes";
import type { TipoItem } from "@/data/tipos";
import { dicionario, ehIdioma } from "@/i18n/dicionarios";
import { alternativas, rota } from "@/i18n/rotas";
import { ANO_FINAL, ANO_INICIAL, itensDoPais, numeros, paises } from "@/lib/consultas";
import { site } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!ehIdioma(lang)) return {};
  return { alternates: { canonical: rota(lang), languages: alternativas() } };
}

const colecoes: TipoItem[] = ["jingle", "imagem", "documento", "video"];

export default async function Inicio({ params }: Props) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  const t = dicionario(lang);
  const n = numeros();
  const comMaterial = paises.filter((p) => itensDoPais(p) > 0);
  const previstos = paises.filter((p) => itensDoPais(p) === 0);

  return (
    <>
      <section className="abertura" aria-labelledby="titulo-inicio">
        <h1 id="titulo-inicio" className="abertura__titulo">
          {t.home.titulo}
        </h1>
        <div className="abertura__texto">
          <p className="abertura__apoio">{t.home.apoio}</p>
          <div className="acoes">
            <BotaoAcaso rotulo={t.home.acaoAcaso} />
            <Link href={rota(lang, "paises")} className="botao botao--secundario">
              {t.home.acaoMapa}
            </Link>
          </div>
          <dl className="legenda">
            <div className="legenda__grupo">
              <dt>
                <span className="legenda__cor legenda__cor--com" aria-hidden="true" />
                {t.home.mapaLegendaCom}
              </dt>
              {comMaterial.map((p) => (
                <dd key={p.slug}>
                  <Link href={rota(lang, "paises", p.slug)}>{p.nome[lang]}</Link>
                </dd>
              ))}
            </div>
            {previstos.length > 0 ? (
              <div className="legenda__grupo">
                <dt>
                  <span className="legenda__cor legenda__cor--previsto" aria-hidden="true" />
                  {t.home.mapaLegendaEmBreve}
                </dt>
                {previstos.map((p) => (
                  <dd key={p.slug}>
                    <Link href={rota(lang, "paises", p.slug)}>{p.nome[lang]}</Link>
                  </dd>
                ))}
              </div>
            ) : null}
          </dl>
        </div>
        <MapaAcervo idioma={lang} titulo={t.home.mapaTitulo} className="abertura__mapa" />
      </section>

      <section className="faixa-dial" aria-labelledby="titulo-dial">
        <div className="faixa-dial__texto">
          <h2 id="titulo-dial">{t.home.dialTitulo}</h2>
          <p>{t.home.dialTexto}</p>
        </div>
        <Dial
          idioma={lang}
          min={ANO_INICIAL}
          max={ANO_FINAL}
          inicial={1989}
          rotulos={{ ano: t.home.dialRotulo, ouvir: t.home.dialOuvir, ver: t.home.dialVer }}
        />
      </section>

      <section className="numeros" aria-labelledby="titulo-numeros">
        <h2 id="titulo-numeros">{t.home.numerosTitulo}</h2>
        <dl className="numeros__lista">
          {(["jingles", "candidatos", "eleicoes", "paises"] as const).map((k) => (
            <div key={k} className="numeros__item">
              <dt>{n[k] === 1 ? t.home.numerosUm[k] : t.home.numeros[k]}</dt>
              <dd>{n[k]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="colecoes" aria-labelledby="titulo-colecoes">
        <h2 id="titulo-colecoes">{t.home.colecoesTitulo}</h2>
        <ul className="colecoes__lista">
          {colecoes.map((c) => {
            const pronta = c === "jingle";
            const info = t.home.colecoes[c];
            return (
              <li key={c} className={pronta ? "colecao colecao--pronta" : "colecao"}>
                <h3 className="colecao__nome">{info.nome}</h3>
                <p className="colecao__texto">{info.texto}</p>
                {pronta ? (
                  <Link href={rota(lang, "acervo")} className="colecao__acao">
                    {t.home.colecaoAbrir}
                  </Link>
                ) : (
                  <p className="colecao__estado">{t.home.colecaoEmPreparo}</p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="canal" aria-labelledby="titulo-canal">
        <h2 id="titulo-canal">{t.home.canalTitulo}</h2>
        <p>{t.home.canalTexto}</p>
        <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="botao botao--primario">
          {t.home.canalAcao}
        </a>
      </section>
    </>
  );
}
