"use client";

import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import type { NotaItem } from "@/data/tipos";
import type { Faixa } from "@/lib/consultas";
import { usePlayer } from "@/components/player/ProvedorPlayer";
import { LinhaFaixa } from "@/components/player/LinhaFaixa";

const SEM_ACENTO = /[̀-ͯ]/g;
const normalizar = (s: string) => s.normalize("NFD").replace(SEM_ACENTO, "").toLowerCase();

export interface RotulosBusca {
  busca: string;
  buscaExemplo: string;
  filtroPais: string;
  filtroTodos: string;
  resultadoUm: string;
  resultadoVarios: string;
  nenhum: string;
  limpar: string;
  tocar: string;
  pausar: string;
  notas: Record<NotaItem, string>;
}

export function BuscaAcervo({ rotulos }: { rotulos: RotulosBusca }) {
  const { catalogo } = usePlayer();
  const [termo, setTermo] = useState("");
  const [pais, setPais] = useState("");
  const termoAdiado = useDeferredValue(termo);
  const lido = useRef(false);

  // A busca fica no endereço (?q=...&pais=...), para poder compartilhar o resultado.
  useEffect(() => {
    const url = new URL(window.location.href);
    setTermo((url.searchParams.get("q") ?? "").slice(0, 80));
    setPais(url.searchParams.get("pais") ?? "");
  }, []);

  useEffect(() => {
    // Na montagem, o efeito acima ainda vai ler o endereço: não sobrescrever.
    if (!lido.current) {
      lido.current = true;
      return;
    }
    const url = new URL(window.location.href);
    if (termoAdiado) url.searchParams.set("q", termoAdiado);
    else url.searchParams.delete("q");
    if (pais) url.searchParams.set("pais", pais);
    else url.searchParams.delete("pais");
    window.history.replaceState(window.history.state, "", url);
  }, [termoAdiado, pais]);
  const idBusca = useId();
  const idPais = useId();

  // Texto de busca de cada faixa, montado uma vez.
  const indice = useMemo(
    () =>
      catalogo.map((f) => ({
        faixa: f,
        texto: normalizar(
          [f.titulo, f.candidato, f.partido, f.paisNome, f.eleicaoRotulo, String(f.ano), f.autoria ?? ""].join(" "),
        ),
      })),
    [catalogo],
  );

  const opcoesPais = useMemo(() => {
    const vistos = new Map<string, string>();
    for (const f of catalogo) vistos.set(f.pais, f.paisNome);
    return [...vistos.entries()].toSorted((a, b) => a[1].localeCompare(b[1]));
  }, [catalogo]);

  const resultados = useMemo(() => {
    const palavras = normalizar(termoAdiado).split(/\s+/).filter(Boolean);
    return indice
      .filter(({ faixa, texto }) => (!pais || faixa.pais === pais) && palavras.every((p) => texto.includes(p)))
      .map(({ faixa }) => faixa);
  }, [indice, termoAdiado, pais]);

  const filtrando = termo !== "" || pais !== "";

  return (
    <div className="busca">
      <div className="busca__campos" role="search">
        <div className="campo campo--largo">
          <label htmlFor={idBusca}>{rotulos.busca}</label>
          <input
            id={idBusca}
            type="search"
            value={termo}
            placeholder={rotulos.buscaExemplo}
            autoComplete="off"
            spellCheck={false}
            maxLength={80}
            onChange={(e) => setTermo(e.target.value)}
          />
        </div>
        <div className="campo">
          <label htmlFor={idPais}>{rotulos.filtroPais}</label>
          <select id={idPais} value={pais} onChange={(e) => setPais(e.target.value)}>
            <option value="">{rotulos.filtroTodos}</option>
            {opcoesPais.map(([slug, nome]) => (
              <option key={slug} value={slug}>
                {nome}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="busca__estado">
        <p aria-live="polite">
          {resultados.length} {resultados.length === 1 ? rotulos.resultadoUm : rotulos.resultadoVarios}
        </p>
        {filtrando ? (
          <button
            type="button"
            className="botao-texto"
            onClick={() => {
              setTermo("");
              setPais("");
            }}
          >
            {rotulos.limpar}
          </button>
        ) : null}
      </div>

      {resultados.length > 0 ? (
        <ul className="faixas faixas--busca">
          {resultados.map((f, i) => (
            <LinhaFaixa
              key={f.id}
              faixa={f}
              fila={resultados}
              indice={i}
              rotulos={{ tocar: rotulos.tocar, pausar: rotulos.pausar, notas: rotulos.notas }}
              contexto={`${f.candidato} (${f.partido}), ${f.paisNome} ${f.eleicaoRotulo}`}
            />
          ))}
        </ul>
      ) : (
        <p className="busca__vazio">{rotulos.nenhum}</p>
      )}
    </div>
  );
}
