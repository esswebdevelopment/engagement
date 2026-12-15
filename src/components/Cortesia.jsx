import useReveal from "../hooks/useReveal.js";
import cortesia from "../data/cortesia.js";
import "../styles/secao.css";

// Seção vermelha "Uma cortesia para vocês". Textos em src/data/cortesia.js.
export default function Cortesia() {
  const [ref, visivel] = useReveal(0.3);

  return (
    <section
      ref={ref}
      className={`secao ${visivel ? "secao--visible" : ""}`}
      aria-label={cortesia.rotulo}
    >
      <div className="secao__conteudo">
        <h2 className="secao__rotulo">{cortesia.rotulo}</h2>
        <p className="secao__destaque">{cortesia.destaque}</p>
        {cortesia.paragrafos.map((p, i) => (
          <p key={i} className="secao__texto">
            {p}
          </p>
        ))}

        <a
          className="secao__botao"
          href={cortesia.cardapioUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {cortesia.botao}
        </a>
      </div>
    </section>
  );
}