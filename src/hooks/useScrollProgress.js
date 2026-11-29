import { useEffect } from "react";

// Acompanha a rolagem dentro de uma seção "alta" e grava o andamento (0 a 1)
// na variável CSS --p do próprio elemento. O primeiro filho é o "palco" fixo (sticky).
// Mexe direto no DOM (sem re-renderizar o React), então fica leve no celular.
export default function useScrollProgress(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;

    const atualizar = () => {
      raf = 0;
      const palco = el.firstElementChild;
      const rect = el.getBoundingClientRect();
      const total = rect.height - palco.offsetHeight; // quanto dá para rolar com o palco fixo
      const p = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      // painel escondido (e fora do alcance do teclado) até começar a entrar
      if (p > 0) el.setAttribute("data-aberto", "");
      else el.removeAttribute("data-aberto");
    };

    const agendar = () => {
      if (!raf) raf = requestAnimationFrame(atualizar);
    };

    atualizar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    return () => {
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}