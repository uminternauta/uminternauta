"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import type { Idioma } from "@/data/tipos";
import type { Faixa } from "@/lib/consultas";
import { Icone } from "@/components/Icone";
import { usePlayer } from "@/components/player/ProvedorPlayer";

interface Estacao {
  ano: number;
  eleicoes: { chave: string; pais: string; paisNome: string; slug: string; rotulo: string; candidatos: string[] }[];
  faixas: Faixa[];
}

function montarEstacoes(catalogo: Faixa[]): Estacao[] {
  const porAno = new Map<number, Estacao>();
  for (const f of catalogo) {
    let est = porAno.get(f.ano);
    if (!est) {
      est = { ano: f.ano, eleicoes: [], faixas: [] };
      porAno.set(f.ano, est);
    }
    est.faixas.push(f);
    const chave = `${f.pais}/${f.eleicao}`;
    let el = est.eleicoes.find((e) => e.chave === chave);
    if (!el) {
      el = { chave, pais: f.pais, paisNome: f.paisNome, slug: f.eleicao, rotulo: f.eleicaoRotulo, candidatos: [] };
      est.eleicoes.push(el);
    }
    if (!el.candidatos.includes(f.candidato)) el.candidatos.push(f.candidato);
  }
  return [...porAno.values()].toSorted((a, b) => a.ano - b.ano);
}

/**
 * O "dial do tempo": um seletor de ano em forma de dial de rádio.
 * Sem JavaScript, a linha do tempo da página de mapa cumpre o mesmo papel.
 */
export function Dial({
  idioma,
  min,
  max,
  inicial,
  rotulos,
}: {
  idioma: Idioma;
  min: number;
  max: number;
  inicial: number;
  rotulos: { ano: string; ouvir: string; ver: string };
}) {
  const { catalogo, tocar } = usePlayer();
  const estacoes = useMemo(() => montarEstacoes(catalogo), [catalogo]);
  const [ano, setAno] = useState(inicial);
  const id = useId();

  // Estação mais próxima do ano escolhido (empate: a mais antiga).
  let sintonizada: Estacao | undefined;
  for (const e of estacoes) {
    if (!sintonizada || Math.abs(e.ano - ano) < Math.abs(sintonizada.ano - ano)) sintonizada = e;
  }

  const anosComMaterial = new Set(estacoes.map((e) => e.ano));
  const marcas: number[] = [];
  for (let a = min; a <= max; a++) marcas.push(a);
  const pos = (a: number) => `${((a - min) / (max - min)) * 100}%`;

  const descricao = sintonizada
    ? `${sintonizada.ano}: ${sintonizada.eleicoes.map((e) => e.paisNome).join(", ")}`
    : String(ano);

  return (
    <div className="dial">
      <div className="dial__leitura" aria-live="polite">
        <p className="dial__ano">{sintonizada?.ano ?? ano}</p>
        {sintonizada ? (
          <ul className="dial__eleicoes">
            {sintonizada.eleicoes.map((e) => (
              <li key={e.chave}>
                <Link href={`/${idioma}/paises/${e.pais}/${e.slug}`} className="dial__eleicao">
                  <span className="dial__pais">
                    {e.paisNome} {e.rotulo}
                  </span>
                  <span className="dial__candidatos">{e.candidatos.join(", ")}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="dial__escala">
        <label htmlFor={id} className="visualmente-oculto">
          {rotulos.ano}
        </label>
        <div className="dial__marcas" aria-hidden="true">
          {marcas.map((a) => (
            <span
              key={a}
              className={
                anosComMaterial.has(a)
                  ? "dial__marca dial__marca--acesa"
                  : a % 10 === 0
                    ? "dial__marca dial__marca--decada"
                    : "dial__marca"
              }
              style={{ left: pos(a) }}
            />
          ))}
          {marcas
            .filter((a) => a % 10 === 0)
            .map((a) => (
              <span key={`r${a}`} className="dial__rotulo" style={{ left: pos(a) }}>
                {a}
              </span>
            ))}
          <span className="dial__agulha" style={{ left: pos(sintonizada?.ano ?? ano) }} />
        </div>
        <input
          id={id}
          className="dial__controle"
          type="range"
          min={min}
          max={max}
          step={1}
          value={ano}
          aria-valuetext={descricao}
          onChange={(e) => setAno(Number(e.target.value))}
          onPointerUp={() => sintonizada && setAno(sintonizada.ano)}
          onKeyDown={(e) => {
            // No teclado, as setas pulam de uma eleição com material para a seguinte.
            const frente = e.key === "ArrowRight" || e.key === "ArrowUp";
            const tras = e.key === "ArrowLeft" || e.key === "ArrowDown";
            if (!frente && !tras) return;
            e.preventDefault();
            const atual = sintonizada?.ano ?? ano;
            const alvo = frente
              ? estacoes.find((s) => s.ano > atual)
              : estacoes.findLast((s) => s.ano < atual);
            if (alvo) setAno(alvo.ano);
          }}
        />
      </div>

      {sintonizada ? (
        <button type="button" className="botao botao--escuro" onClick={() => tocar(sintonizada.faixas, 0)}>
          <Icone nome="tocar" />
          {rotulos.ouvir} {sintonizada.ano}
        </button>
      ) : null}
    </div>
  );
}
