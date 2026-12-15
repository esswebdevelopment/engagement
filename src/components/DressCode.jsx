import useReveal from "../hooks/useReveal.js";
import dresscode from "../data/dresscode.js";
import "../styles/secao.css";

// Seção vermelha do Dress Code. Textos em src/data/dresscode.js.
export default function DressCode() {
  const [ref, visivel] = useReveal(0.3);

  return (
    <section
      ref={ref}
      className={`secao ${visivel ? "secao--visible" : ""}`}
      aria-label={dresscode.rotulo}
    >
      <div className="secao__conteudo">
        <h2 className="secao__rotulo">{dresscode.rotulo}</h2>
        <p className="secao__destaque">{dresscode.destaque}</p>
        {dresscode.paragrafos.map((p, i) => (
          <p key={i} className="secao__texto">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}