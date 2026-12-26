"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { NotaItem } from "@/data/tipos";
import { Animacao } from "@/components/Animacao";
import { Icone } from "@/components/Icone";
import { usePlayer } from "./ProvedorPlayer";
import { ControleVolume } from "./ControleVolume";

export interface RotulosPlayer {
  regiao: string;
  tocar: string;
  pausar: string;
  anterior: string;
  proxima: string;
  progresso: string;
  fechar: string;
  tocando: string;
  erro: string;
  notas: Record<NotaItem, string>;
}

function tempo(segundos: number): string {
  if (!Number.isFinite(segundos) || segundos < 0) return "0:00";
  const m = Math.floor(segundos / 60);
  const s = Math.floor(segundos % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function BarraPlayer({ rotulos }: { rotulos: RotulosPlayer }) {
  const { atual, tocando, carregando, erro, audioRef, alternar, proxima, anterior, fechar, fila, indice } =
    usePlayer();
  const [posicao, setPosicao] = useState(0);
  const [duracao, setDuracao] = useState(0);

  // O tempo muda várias vezes por segundo: fica só neste componente, não no contexto.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const aoAtualizar = () => setPosicao(audio.currentTime);
    const aoCarregar = () => setDuracao(audio.duration);
    audio.addEventListener("timeupdate", aoAtualizar);
    audio.addEventListener("loadedmetadata", aoCarregar);
    audio.addEventListener("durationchange", aoCarregar);
    return () => {
      audio.removeEventListener("timeupdate", aoAtualizar);
      audio.removeEventListener("loadedmetadata", aoCarregar);
      audio.removeEventListener("durationchange", aoCarregar);
    };
  }, [audioRef]);

  useEffect(() => {
    setPosicao(0);
    setDuracao(0);
  }, [atual]);

  if (!atual) return null;

  const temAnterior = indice > 0;
  const temProxima = indice + 1 < fila.length;

  return (
    <section className="player" aria-label={rotulos.regiao}>
      <div className="player__sinal">
        {carregando ? (
          <Animacao nome="vinil" className="player__lottie" />
        ) : (
          <Animacao nome="equalizador" tocando={tocando} quadroParado={12} className="player__lottie" />
        )}
      </div>

      <div className="player__info" aria-live="polite">
        <p className="player__titulo">
          <span className="visualmente-oculto">{rotulos.tocando}: </span>
          {atual.titulo}
          {atual.nota ? <span className="player__nota"> ({rotulos.notas[atual.nota]})</span> : null}
        </p>
        <p className="player__contexto">
          {atual.candidato}, {atual.partido}. {atual.paisNome} {atual.eleicaoRotulo}
        </p>
        {erro ? <p className="player__erro">{rotulos.erro}</p> : null}
      </div>

      <div className="player__controles">
        <button type="button" className="botao-icone" onClick={anterior} aria-label={rotulos.anterior} disabled={!temAnterior && posicao < 3}>
          <Icone nome="anterior" />
        </button>
        <button
          type="button"
          className="botao-icone botao-icone--principal"
          onClick={alternar}
          aria-label={tocando ? rotulos.pausar : rotulos.tocar}
        >
          <Icone nome={tocando ? "pausar" : "tocar"} />
        </button>
        <button type="button" className="botao-icone" onClick={proxima} aria-label={rotulos.proxima} disabled={!temProxima}>
          <Icone nome="proxima" />
        </button>
      </div>

      <div className="player__tempo">
        <span className="player__relogio">{tempo(posicao)}</span>
        <input
          type="range"
          className="player__barra"
          min={0}
          max={duracao || 0}
          step={0.1}
          value={Math.min(posicao, duracao || 0)}
          aria-label={rotulos.progresso}
          aria-valuetext={`${tempo(posicao)} / ${tempo(duracao)}`}
          style={{ "--progresso": duracao ? `${(posicao / duracao) * 100}%` : "0%" } as CSSProperties}
          onChange={(e) => {
            const audio = audioRef.current;
            if (audio) audio.currentTime = Number(e.target.value);
            setPosicao(Number(e.target.value));
          }}
        />
        <span className="player__relogio">{tempo(duracao)}</span>
      </div>

      <div className="player__volume">
        <ControleVolume />
      </div>

      <button type="button" className="botao-icone player__fechar" onClick={fechar} aria-label={rotulos.fechar}>
        <Icone nome="fechar" />
      </button>
    </section>
  );
}
