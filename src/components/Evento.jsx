import useReveal from "../hooks/useReveal.js";
import Arte from "./Arte.jsx";
import evento from "../data/evento.js";
import arte from "../assets/section-localizacao.svg";
import "../styles/evento.css";

// Seção vermelha: local, data, endereço e botão "Maps" (imagem do Figma + link por cima).
export default function Evento() {
  const [ref, visivel] = useReveal(0.3);

  return (
    <section
      ref={ref}
      className={`evento ${visivel ? "evento--visible" : ""}`}
      aria-label="Informações do evento"
    >
      <div className="evento__card">
        <Arte
          src={arte}
          alt={evento.alt}
          largura={244}
          altura={135}
          link={{ href: evento.mapsUrl, rotulo: evento.rotuloLink, x: 68, y: 105, w: 107, h: 30 }}
        />
      </div>
    </section>
  );
}