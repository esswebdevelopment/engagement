import { useRef } from "react";
import useScrollProgress from "../hooks/useScrollProgress.js";
import "../styles/transicao.css";

// Palco fixo: o "fundo" (seção branca) fica parado na tela enquanto o "painel"
// (seção vermelha) entra da esquerda para a direita, acompanhando a rolagem,
// até cobrir a tela toda. Depois disso a página segue normalmente.
export default function Transicao({ fundo, painel }) {
  const ref = useRef(null);
  useScrollProgress(ref);

  return (
    <div ref={ref} className="transicao">
      <div className="transicao__palco">
        <div className="transicao__fundo">{fundo}</div>
        <div className="transicao__painel">{painel}</div>
      </div>
    </div>
  );
}