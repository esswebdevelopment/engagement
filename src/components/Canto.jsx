import cantoBranco from "../assets/canto-branco.svg";
import cantoPreto from "../assets/canto-preto.svg";
import "../styles/canto.css";

const IMAGENS = { branco: cantoBranco, preto: cantoPreto };

// Canto ornamentado da moldura, para usar em qualquer seção.
//
// SETA (um canto girado 45°, com a ponta para cima ou para baixo):
//   posicao="seta-cima"  -> fica ACIMA do pai, com a ponta para cima  (use acima de um texto)
//   posicao="seta-baixo" -> fica ABAIXO do pai, com a ponta para baixo (use abaixo de um botão)
//   O pai precisa ter position: relative. Use espelhar para inverter o lado dos braços.
//
// CANTOS (o pai precisa ter position: relative):
//   "superior-esquerdo" | "superior-direito" | "inferior-esquerdo" | "inferior-direito"
//   "superior-centro" | "inferior-centro" (dois cantos espelhados formando uma peça simétrica)
//
//   cor: "branco" (para fundos escuros) | "preto" (para fundos claros)
export default function Canto({ posicao = "seta-cima", cor = "branco", espelhar = false }) {
  const src = IMAGENS[cor];

  if (posicao === "seta-cima" || posicao === "seta-baixo") {
    return (
      <span
        className={`canto-seta canto-seta--${posicao} ${espelhar ? "canto-seta--espelhado" : ""}`}
        aria-hidden="true"
      >
        <img src={src} alt="" width="98" height="109" />
      </span>
    );
  }

  if (posicao === "superior-centro" || posicao === "inferior-centro") {
    return (
      <span className={`canto-centro canto-centro--${posicao}`} aria-hidden="true">
        <img src={src} alt="" width="98" height="109" />
        <img src={src} alt="" width="98" height="109" />
      </span>
    );
  }

  return (
    <img
      className={`canto canto--${posicao}`}
      src={src}
      alt=""
      aria-hidden="true"
      width="98"
      height="109"
    />
  );
}