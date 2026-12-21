import useReveal from "../hooks/useReveal.js";
import Arte from "./Arte.jsx";
import cortesia from "../data/cortesia.js";
import arte from "../assets/section-voucher.svg";
import "../styles/secao.css";

// Seção "Seu voucher": imagem do Figma + link por cima do botão "Acessar Menu".
export default function Cortesia() {
  const [ref, visivel] = useReveal(0.3);

  return (
    <section
      ref={ref}
      className={`secao ${visivel ? "secao--visible" : ""}`}
      aria-label="Seu voucher"
    >
      <div className="secao__conteudo">
        <Arte
          src={arte}
          alt={cortesia.alt}
          largura={273}
          altura={240}
          link={{ href: cortesia.cardapioUrl, rotulo: cortesia.rotuloLink, x: 83, y: 210, w: 107, h: 30 }}
        />
      </div>
    </section>
  );
}