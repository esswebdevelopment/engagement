import { useEffect, useState } from "react";
import { slides } from "../data/slides.js";
import "../styles/heroslides.css";

const PRIMEIRA_TROCA = 9000; // ms depois de entrar no site (dá tempo da foto "sair do desfoque")
const INTERVALO = 7000; // ms que cada foto fica na tela

// Slide da capa: as fotos se sobrepõem com um fade lento, sem botões.
// "ativo" = true quando a pessoa já tocou em "entrar".
export default function HeroSlides({ ativo }) {
  const [{ atual, anterior }, setEstado] = useState({ atual: 0, anterior: -1 });

  useEffect(() => {
    if (!ativo) return;
    // quem prefere menos movimento fica só com a primeira foto
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer;
    const trocar = () => {
      // não troca com a aba escondida nem depois que a capa saiu da tela (economiza bateria)
      const capaVisivel = window.scrollY < window.innerHeight;
      if (!document.hidden && capaVisivel) {
        setEstado((s) => ({ atual: (s.atual + 1) % slides.length, anterior: s.atual }));
      }
      timer = setTimeout(trocar, INTERVALO);
    };
    timer = setTimeout(trocar, PRIMEIRA_TROCA);
    return () => clearTimeout(timer);
  }, [ativo]);

  return (
    // "hero__image" mantém o efeito de desfoque da entrada, que já existe no home.css
    <div className="hero__image hero__slides" aria-hidden="true">
      {slides.map((s, i) => {
        const classes = [
          "slide",
          i === atual && "slide--atual",
          i === anterior && "slide--anterior",
          ativo && (i === atual || i === anterior) && "slide--zoom",
          s.pb && "slide--pb",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <div key={s.src} className={classes}>
            <img
              className="slide__img"
              src={s.src}
              srcSet={s.srcSet}
              sizes="100vw"
              alt=""
              decoding="async"
              fetchPriority={i === 0 ? "high" : "low"}
              style={{ objectPosition: s.posicao }}
            />
          </div>
        );
      })}
    </div>
  );
}