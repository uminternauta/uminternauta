import type { CSSProperties } from "react";
import Link from "next/link";
import type { Idioma } from "@/data/tipos";
import { rota } from "@/i18n/rotas";
import { itensDoPais, paisPorIso } from "@/lib/consultas";
import { mapa } from "@/lib/geo";

/**
 * Mapa do acervo, desenhado no servidor (SVG puro, zero JavaScript no navegador).
 * Países com material acendem e levam à página do país.
 */
export function MapaAcervo({ idioma, titulo, className }: { idioma: Idioma; titulo: string; className?: string }) {
  return (
    <figure className={className ? `mapa ${className}` : "mapa"}>
      <svg
        className="mapa__svg"
        viewBox={`0 0 ${mapa.largura} ${mapa.altura}`}
        role="group"
        aria-label={titulo}
        preserveAspectRatio="xMidYMid meet"
      >
        <path className="mapa__fundo" d={mapa.fundo} aria-hidden="true" />
        {mapa.acervo.map(({ iso, d }, i) => {
          const pais = paisPorIso(iso);
          if (!pais) return null;
          const total = itensDoPais(pais);
          return (
            <Link
              key={iso}
              href={rota(idioma, "paises", pais.slug)}
              className={total > 0 ? "mapa__pais mapa__pais--com" : "mapa__pais mapa__pais--previsto"}
              aria-label={pais.nome[idioma]}
              style={{ "--i": i } as CSSProperties}
            >
              <path d={d} />
            </Link>
          );
        })}
      </svg>
    </figure>
  );
}
