import useReveal from "../hooks/useReveal.js";
import { boasvindas } from "../data/boasvindas.js";
import "../styles/boasvindas.css";

// Seção branca com a moldura ornamentada e o texto de boas-vindas dentro.
// O texto vem de src/data/boasvindas.js (é lá que você edita).
export default function Boasvindas() {
  const [ref, visivel] = useReveal(0.2);

  return (
    <section
      ref={ref}
      className={`boasvindas ${visivel ? "boasvindas--visible" : ""}`}
      aria-label="Boas-vindas"
    >
      {/* a moldura é desenhada pelo CSS (border-image) e se ajusta ao tamanho do texto */}
      <div className="boasvindas__moldura">
        <div className="boasvindas__texto">
          {boasvindas.paragrafos.map((p, i) => (
            <p key={i} className="boasvindas__paragrafo">
              {p}
            </p>
          ))}
          <p className="boasvindas__fecho">{boasvindas.fecho}</p>
        </div>
      </div>
    </section>
  );
}