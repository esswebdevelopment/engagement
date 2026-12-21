import useReveal from "../hooks/useReveal.js";
import Arte from "./Arte.jsx";
import { boasvindas } from "../data/boasvindas.js";
import arte from "../assets/section-noivado.svg";
import "../styles/boasvindas.css";

// Seção branca com a moldura ornamentada e o texto (imagem do Figma) dentro.
export default function Boasvindas() {
  const [ref, visivel] = useReveal(0.2);

  return (
    <section
      ref={ref}
      className={`boasvindas ${visivel ? "boasvindas--visible" : ""}`}
      aria-label="Boas-vindas"
    >
      {/* a moldura é desenhada pelo CSS (border-image) e se ajusta ao tamanho da imagem */}
      <div className="boasvindas__moldura">
        <Arte src={arte} alt={boasvindas.alt} largura={284} altura={119} />
      </div>
    </section>
  );
}