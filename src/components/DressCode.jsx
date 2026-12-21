import useReveal from "../hooks/useReveal.js";
import Arte from "./Arte.jsx";
import dresscode from "../data/dresscode.js";
import arte from "../assets/section-dresscode.svg";
import "../styles/secao.css";

export default function DressCode() {
  const [ref, visivel] = useReveal(0.3);

  return (
    <section
      ref={ref}
      className={`secao ${visivel ? "secao--visible" : ""}`}
      aria-label="Dress Code"
    >
      <div className="secao__conteudo">
        <Arte src={arte} alt={dresscode.alt} largura={299} altura={170} />
      </div>
    </section>
  );
}