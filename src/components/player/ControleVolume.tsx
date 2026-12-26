"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { usePlayer } from "./ProvedorPlayer";

export function ControleVolume({ rotulo = "Volume" }: { rotulo?: string }) {
  const { audioRef } = usePlayer();
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setVolume(audio.volume);
    const aoMudar = () => setVolume(audio.volume);
    audio.addEventListener("volumechange", aoMudar);
    return () => audio.removeEventListener("volumechange", aoMudar);
  }, [audioRef]);

  return (
    <input
      type="range"
      className="player__barra"
      min={0}
      max={1}
      step={0.05}
      value={volume}
      aria-label={rotulo}
      title={rotulo}
      style={{ width: "6rem", "--progresso": `${volume * 100}%` } as CSSProperties}
      onChange={(e) => {
        if (audioRef.current) audioRef.current.volume = Number(e.target.value);
      }}
    />
  );
}
