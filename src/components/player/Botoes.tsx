"use client";

import type { Faixa } from "@/lib/consultas";
import { Icone } from "@/components/Icone";
import { usePlayer } from "./ProvedorPlayer";

/** Sorteia uma faixa do acervo e segue tocando a partir dela. */
export function BotaoAcaso({ rotulo, className }: { rotulo: string; className?: string }) {
  const { tocarAcaso } = usePlayer();
  return (
    <button type="button" className={className ?? "botao botao--primario"} onClick={tocarAcaso}>
      <Icone nome="tocar" />
      {rotulo}
    </button>
  );
}

/** Toca uma lista inteira (por exemplo, todos os jingles de uma eleição). */
export function BotaoOuvirTudo({ faixas, rotulo, className }: { faixas: Faixa[]; rotulo: string; className?: string }) {
  const { tocar } = usePlayer();
  return (
    <button type="button" className={className ?? "botao botao--primario"} onClick={() => tocar(faixas, 0)}>
      <Icone nome="tocar" />
      {rotulo}
    </button>
  );
}
