"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";

/**
 * Toca uma animação Lottie de /public/lottie.
 * - O motor (lottie-web, versão "light", sem eval) só é baixado quando a animação aparece na tela.
 * - Com "reduzir movimento" ligado no sistema, mostra um quadro parado.
 */
export function Animacao({
  nome,
  tocando = true,
  quadroParado = 0,
  className,
}: {
  nome: "equalizador" | "vinil";
  tocando?: boolean;
  quadroParado?: number;
  className?: string;
}) {
  const caixa = useRef<HTMLDivElement>(null);
  const anim = useRef<AnimationItem | null>(null);
  const tocandoRef = useRef(tocando);
  useEffect(() => {
    tocandoRef.current = tocando;
  }, [tocando]);

  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    let cancelado = false;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const carregar = async () => {
      const [{ default: lottie }, dados] = await Promise.all([
        // @ts-ignore: a build "light" não tem tipos próprios em todas as versões
        import("lottie-web/build/player/lottie_light") as Promise<{ default: typeof import("lottie-web").default }>,
        fetch(`/lottie/${nome}.json`).then((r) => r.json()),
      ]);
      if (cancelado) return;
      anim.current = lottie.loadAnimation({
        container: el,
        renderer: "svg",
        loop: true,
        autoplay: false,
        animationData: dados,
        rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
      });
      if (reduzir || !tocandoRef.current) anim.current.goToAndStop(quadroParado, true);
      else anim.current.play();
    };

    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          observador.disconnect();
          void carregar();
        }
      },
      { rootMargin: "200px" },
    );
    observador.observe(el);

    return () => {
      cancelado = true;
      observador.disconnect();
      anim.current?.destroy();
      anim.current = null;
    };
  }, [nome, quadroParado]);

  useEffect(() => {
    const a = anim.current;
    if (!a) return;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (tocando && !reduzir) a.play();
    else a.goToAndStop(quadroParado, true);
  }, [tocando, quadroParado]);

  return <div ref={caixa} className={className} aria-hidden="true" />;
}
