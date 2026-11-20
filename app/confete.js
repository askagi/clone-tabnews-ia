"use client";

import { useEffect, useState } from "react";

export default function Confete() {
  const [Confetti, setConfetti] = useState(null);
  const [dimensoes, setDimensoes] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelado = false;

    function atualizarDimensoes() {
      setDimensoes({ largura: window.innerWidth, altura: window.innerHeight });
    }

    // Carrega a biblioteca só no navegador, fora do bundle inicial.
    import("react-confetti").then((modulo) => {
      if (cancelado) return;
      atualizarDimensoes();
      setConfetti(() => modulo.default);
    });

    window.addEventListener("resize", atualizarDimensoes, { passive: true });
    return () => {
      cancelado = true;
      window.removeEventListener("resize", atualizarDimensoes);
    };
  }, []);

  if (!Confetti || !dimensoes) return null;

  return (
    <Confetti
      width={dimensoes.largura}
      height={dimensoes.altura}
      recycle={false}
      numberOfPieces={400}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
