"use client";

import type { Faixa } from "@/lib/consultas";
import { LinhaFaixa, type RotulosLinha } from "./LinhaFaixa";

export interface GrupoCandidato {
  slug: string;
  nome: string;
  partido: string;
  faixas: Faixa[];
}

/**
 * Os candidatos de uma eleição com seus jingles.
 * As faixas chegam do servidor uma única vez; a fila do player é a eleição inteira.
 */
export function FaixasDaEleicao({ grupos, rotulos }: { grupos: GrupoCandidato[]; rotulos: RotulosLinha }) {
  const fila = grupos.flatMap((g) => g.faixas);
  let posicao = 0;

  return (
    <div className="candidatos">
      {grupos.map((g) => {
        const inicio = posicao;
        posicao += g.faixas.length;
        return (
          <section key={g.slug} id={g.slug} className="candidato" aria-labelledby={`cand-${g.slug}`}>
            <h3 id={`cand-${g.slug}`} className="candidato__nome">
              {g.nome}
              <span className="candidato__partido">{g.partido}</span>
            </h3>
            <ul className="faixas">
              {g.faixas.map((f, i) => (
                <LinhaFaixa key={f.id} faixa={f} fila={fila} indice={inicio + i} rotulos={rotulos} />
              ))}
            </ul>
            <noscript>
              {g.faixas.map((f) => (
                <p key={f.id} className="faixa-sem-js">
                  {f.titulo}
                  <audio controls preload="none" src={f.arquivo} />
                </p>
              ))}
            </noscript>
          </section>
        );
      })}
    </div>
  );
}
