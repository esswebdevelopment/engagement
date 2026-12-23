import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "../styles/rolagem.css";

// Ajustes da sensação de rolagem:
const SUAVIDADE = 0.07; // menor = mais lenta e macia (0.05 muito suave, 0.1 padrão do Lenis)
const VELOCIDADE = 0.8; // menor = cada giro da roda anda menos (1 = normal)

// Rolagem suave só para a roda do mouse. No celular (toque) continua a rolagem nativa.
// "ativo" = false trava a rolagem (usado enquanto a tela de entrada está aberta).
export default function useRolagemSuave(ativo) {
  const lenisRef = useRef(null);

  // cria uma vez só
  useEffect(() => {
    // quem prefere menos movimento fica com a rolagem normal
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: SUAVIDADE,
      wheelMultiplier: VELOCIDADE,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let raf = requestAnimationFrame(function loop(tempo) {
      lenis.raf(tempo);
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // trava / libera junto com a tela de entrada
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (ativo) lenis.start();
    else lenis.stop();
  }, [ativo]);
}