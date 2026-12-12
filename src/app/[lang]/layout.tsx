import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { ProvedorPlayer } from "@/components/player/ProvedorPlayer";
import { BarraPlayer } from "@/components/player/BarraPlayer";
import { dicionario, ehIdioma, idiomas } from "@/i18n/dicionarios";
import { alternativas } from "@/i18n/rotas";
import { todasAsFaixas } from "@/lib/consultas";
import { site } from "@/lib/site";
import "../globais.css";

// A fonte é baixada no build e servida pelo próprio site (sem chamada ao Google no navegador).
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--fonte",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return idiomas.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0f1a24",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!ehIdioma(lang)) return {};
  const t = dicionario(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.nome} · ${t.home.titulo}`, template: `%s · ${site.nome}` },
    description: t.site.descricao,
    alternates: { canonical: `/${lang}`, languages: alternativas() },
    openGraph: { siteName: site.nome, type: "website", locale: t.htmlLang.replace("-", "_") },
    robots: { index: true, follow: true },
  };
}

export default async function LayoutIdioma({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!ehIdioma(lang)) notFound();
  const t = dicionario(lang);

  return (
    <html lang={t.htmlLang} className={archivo.variable}>
      <body>
        <a className="pular" href="#conteudo">
          {t.nav.pularConteudo}
        </a>
        <ProvedorPlayer catalogo={todasAsFaixas(lang)}>
          <Cabecalho idioma={lang} />
          <main id="conteudo">{children}</main>
          <Rodape idioma={lang} />
          <BarraPlayer
            rotulos={{ ...t.player, notas: t.notas }}
          />
        </ProvedorPlayer>
      </body>
    </html>
  );
}
