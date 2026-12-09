import Canto from "./Canto.jsx";
import useReveal from "../hooks/useReveal.js";
import monograma from "../assets/monograma.svg";
import { padrinhos } from "../data/padrinhos.js";
import "../styles/padrinhos.css";

// Carta exclusiva dos padrinhos. Só é montada quando o convidado tem "tipo": "padrinhos".
export default function Padrinhos({ convidado }) {
  const [ref, visivel] = useReveal(0.25);
  const { rotulo, titulo, paragrafos, assinatura } = padrinhos;
  const total = paragrafos.length + (convidado.mensagem ? 1 : 0);

  return (
    <section
      ref={ref}
      className={`carta ${visivel ? "carta--visible" : ""}`}
      aria-label="Carta para os padrinhos"
    >
      <div className="carta__conteudo">
        <Canto posicao="seta-cima" cor="branco" />

        <p className="carta__rotulo">{rotulo}</p>
        <h2 className="carta__nome">{convidado.nome}</h2>
        <p className="carta__titulo">{titulo}</p>

        {paragrafos.map((p, i) => (
          <p key={i} className="carta__paragrafo" style={{ "--i": i }}>
            {p}
          </p>
        ))}

        {convidado.mensagem && (
          <p className="carta__paragrafo carta__paragrafo--pessoal" style={{ "--i": paragrafos.length }}>
            {convidado.mensagem}
          </p>
        )}

        <p className="carta__assinatura" style={{ "--i": total }}>
          {assinatura}
        </p>
        <img className="carta__monograma" src={monograma} alt="" aria-hidden="true" width="40" />
      </div>
    </section>
  );
}