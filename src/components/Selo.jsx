import "../styles/selo.css";

// Selo de envio do RSVP: círculo girando que se fecha e vira um check.
// pronto = false -> girando (enviando) | pronto = true -> anel fechado com check.
// O mesmo elemento é reaproveitado entre os dois estados, por isso a transição é suave.
// Tamanho: width/height abaixo (em pixels).
export default function Selo({ pronto }) {
  return (
    <svg
      className={`selo ${pronto ? "selo--pronto" : ""}`}
      viewBox="0 0 64 64"
      width="40"
      height="40"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="selo__trilho" cx="32" cy="32" r="28" />
      <circle className="selo__arco" cx="32" cy="32" r="28" />
      <path className="selo__check" d="M20 33.5 L28.5 42 L44.5 23.5" />
    </svg>
  );
}