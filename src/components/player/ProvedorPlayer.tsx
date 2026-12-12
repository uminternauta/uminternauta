"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import type { Faixa } from "@/lib/consultas";

interface EstadoPlayer {
  /** Todas as faixas do acervo no idioma atual (para o sorteio e o dial). */
  catalogo: Faixa[];
  fila: Faixa[];
  indice: number;
  atual: Faixa | null;
  tocando: boolean;
  carregando: boolean;
  erro: boolean;
  audioRef: RefObject<HTMLAudioElement | null>;
  tocar: (fila: Faixa[], indice?: number) => void;
  alternar: () => void;
  proxima: () => void;
  anterior: () => void;
  fechar: () => void;
  tocarAcaso: () => void;
}

const Contexto = createContext<EstadoPlayer | null>(null);

const CHAVE_VOLUME = "uminternauta:volume:v1";

export function usePlayer(): EstadoPlayer {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("usePlayer precisa estar dentro de <ProvedorPlayer>");
  return ctx;
}

export function ProvedorPlayer({ catalogo, children }: { catalogo: Faixa[]; children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [fila, setFila] = useState<Faixa[]>([]);
  const [indice, setIndice] = useState(0);
  const [tocando, setTocando] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(false);

  const atual = fila[indice] ?? null;

  // Volume salvo no navegador (só o número; nenhum dado pessoal).
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      const salvo = Number(localStorage.getItem(CHAVE_VOLUME));
      if (salvo > 0 && salvo <= 1) audio.volume = salvo;
    } catch {
      /* armazenamento indisponível: segue com o volume padrão */
    }
    const aoMudarVolume = () => {
      try {
        localStorage.setItem(CHAVE_VOLUME, String(audio.volume));
      } catch {
        /* ignora */
      }
    };
    audio.addEventListener("volumechange", aoMudarVolume);
    return () => audio.removeEventListener("volumechange", aoMudarVolume);
  }, []);

  // Troca de faixa: carrega e toca.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !atual) return;
    setErro(false);
    audio.src = atual.arquivo;
    audio.play().catch(() => setTocando(false));

    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: atual.titulo,
        artist: `${atual.candidato} (${atual.partido})`,
        album: `${atual.paisNome} ${atual.eleicaoRotulo}`,
      });
    }
  }, [atual]);

  const proxima = useCallback(() => {
    setIndice((i) => (i + 1 < fila.length ? i + 1 : i));
  }, [fila.length]);

  const anterior = useCallback(() => {
    const audio = audioRef.current;
    // Como nos players de música: se já passou de 3 s, volta ao início da faixa.
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    setIndice((i) => (i > 0 ? i - 1 : 0));
  }, []);

  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.setActionHandler("nexttrack", proxima);
    navigator.mediaSession.setActionHandler("previoustrack", anterior);
    return () => {
      navigator.mediaSession.setActionHandler("nexttrack", null);
      navigator.mediaSession.setActionHandler("previoustrack", null);
    };
  }, [proxima, anterior]);

  const tocar = useCallback((novaFila: Faixa[], novoIndice = 0) => {
    if (novaFila.length === 0) return;
    setFila(novaFila);
    setIndice(novoIndice);
    // Mesma faixa de novo: o efeito de troca não dispara, então toca daqui.
    const audio = audioRef.current;
    if (audio && audio.src.endsWith(novaFila[novoIndice].arquivo)) {
      audio.play().catch(() => setTocando(false));
    }
  }, []);

  const alternar = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !audio.src) return;
    if (audio.paused) audio.play().catch(() => setTocando(false));
    else audio.pause();
  }, []);

  const fechar = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    setFila([]);
    setIndice(0);
  }, []);

  const tocarAcaso = useCallback(() => {
    if (catalogo.length === 0) return;
    const sorteada = Math.floor(Math.random() * catalogo.length);
    // Depois da sorteada, segue em ordem pelo acervo.
    tocar([...catalogo.slice(sorteada), ...catalogo.slice(0, sorteada)], 0);
  }, [catalogo, tocar]);

  const valor = useMemo<EstadoPlayer>(
    () => ({
      catalogo,
      fila,
      indice,
      atual,
      tocando,
      carregando,
      erro,
      audioRef,
      tocar,
      alternar,
      proxima,
      anterior,
      fechar,
      tocarAcaso,
    }),
    [catalogo, fila, indice, atual, tocando, carregando, erro, tocar, alternar, proxima, anterior, fechar, tocarAcaso],
  );

  return (
    <Contexto.Provider value={valor}>
      {children}
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        onWaiting={() => setCarregando(true)}
        onPlaying={() => setCarregando(false)}
        onCanPlay={() => setCarregando(false)}
        onError={() => {
          if (audioRef.current?.getAttribute("src")) {
            setErro(true);
            setCarregando(false);
          }
        }}
        onEnded={() => {
          if (indice + 1 < fila.length) setIndice(indice + 1);
        }}
      />
    </Contexto.Provider>
  );
}
