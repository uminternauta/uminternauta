"use client";

import type { NotaItem } from "@/data/tipos";
import type { Faixa } from "@/lib/consultas";
import { Animacao } from "@/components/Animacao";
import { Icone } from "@/components/Icone";
import { usePlayer } from "./ProvedorPlayer";

export interface RotulosLinha {
  tocar: string;
  pausar: string;
  notas: Record<NotaItem, string>;
}

/**
 * Uma faixa tocável. Ao tocar, a fila passa a ser `fila` a partir desta faixa,
 * então o player segue para as próximas da mesma lista.
 */
export function LinhaFaixa({
  faixa,
  fila,
  indice,
  rotulos,
  contexto,
}: {
  faixa: Faixa;
  fila: Faixa[];
  indice: number;
  rotulos: RotulosLinha;
  /** Texto extra sob o título (usado na busca: candidato, país, ano). */
  contexto?: string;
}) {
  const { atual, tocando, tocar, alternar } = usePlayer();
  const ehAtual = atual?.id === faixa.id;
  const tocandoEsta = ehAtual && tocando;

  return (
    <li className={ehAtual ? "faixa faixa--atual" : "faixa"}>
      <button
        type="button"
        className="faixa__botao"
        aria-pressed={tocandoEsta}
        aria-label={`${tocandoEsta ? rotulos.pausar : rotulos.tocar}: ${faixa.titulo}${
          faixa.nota ? ` (${rotulos.notas[faixa.nota]})` : ""
        }`}
        onClick={() => (ehAtual ? alternar() : tocar(fila, indice))}
      >
        <Icone nome={tocandoEsta ? "pausar" : "tocar"} />
      </button>
      <div className="faixa__texto">
        <span className="faixa__titulo">
          {faixa.titulo}
          {faixa.nota ? <span className="faixa__nota"> ({rotulos.notas[faixa.nota]})</span> : null}
        </span>
        {faixa.autoria || contexto ? (
          <span className="faixa__contexto">{[contexto, faixa.autoria].filter(Boolean).join(". ")}</span>
        ) : null}
      </div>
      {ehAtual ? <Animacao nome="equalizador" tocando={tocando} quadroParado={12} className="faixa__lottie" /> : null}
    </li>
  );
}
