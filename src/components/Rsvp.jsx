import { useEffect, useRef, useState } from "react";
import Canto from "./Canto.jsx";
import Selo from "./Selo.jsx";
import useReveal from "../hooks/useReveal.js";
import { enviarResposta, lerRespostaSalva } from "../services/rsvp.js";
import { linkWhatsApp } from "../services/whatsapp.js";
import { rsvpTextos } from "../data/rsvp.js";
import "../styles/rsvp.css";

const TEMPO_MINIMO = 1200; // ms que o círculo gira, mesmo com internet rápida

function IconeWhats() {
  return (
    <svg
      className="rsvp__icone"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z" />
    </svg>
  );
}

// Cartão interno: só monta quando já sabemos quem é o convidado,
// assim o useReveal encontra o elemento no primeiro render.
function RsvpCartao({ status, convidado, variante }) {
  const [ref, visivel] = useReveal(0.2);
  const codigo = convidado?.codigo;

  const [resposta, setResposta] = useState(() => (codigo ? lerRespostaSalva(codigo) : null));
  // fase: pergunta | enviando | erro | enviado
  const [fase, setFase] = useState(() => (codigo && lerRespostaSalva(codigo) ? "enviado" : "pergunta"));

  const tituloRef = useRef(null);
  const interagiu = useRef(false);

  // Depois de uma ação do convidado, leva o foco ao título (leitores de tela anunciam o resultado)
  useEffect(() => {
    if (interagiu.current && fase !== "enviando") tituloRef.current?.focus();
  }, [fase]);

  const t = { ...rsvpTextos.padrao, ...(rsvpTextos[variante] || {}) };
  const plural = convidado?.plural ?? false;
  const enviando = fase === "enviando";

  const responder = async (valor) => {
    if (enviando) return;
    interagiu.current = true;
    setResposta(valor);
    setFase("enviando");
    const inicio = Date.now();
    try {
      await enviarResposta({ codigo, nome: convidado.nome, resposta: valor });
      // garante que o círculo gire por um instante antes de virar check
      const falta = TEMPO_MINIMO - (Date.now() - inicio);
      if (falta > 0) await new Promise((ok) => setTimeout(ok, falta));
      setFase("enviado");
    } catch {
      setFase("erro");
    }
  };

  const voltarParaPergunta = () => {
    interagiu.current = true;
    setFase("pergunta");
  };

  let titulo;
  let texto = null;
  if (status === "invalido") {
    titulo = t.invalidoTitulo;
    texto = t.invalidoTexto;
  } else if (fase === "enviado") {
    const sim = resposta === "confirmado";
    titulo = sim ? t.obrigadoSimTitulo : t.obrigadoNaoTitulo;
    texto = sim ? t.obrigadoSimTexto(plural) : t.obrigadoNaoTexto(plural);
  } else if (fase === "erro") {
    titulo = t.erroTitulo;
    texto = t.erroTexto;
  } else {
    titulo = t.pergunta(plural);
  }

  const whats = linkWhatsApp(convidado);

  return (
    <section
      ref={ref}
      className={`rsvp rsvp--${variante} ${visivel ? "rsvp--visible" : ""}`}
      aria-label="Confirmação de presença"
    >
      <div className="rsvp__conteudo" aria-busy={enviando}>
        <Canto posicao="seta-cima" cor="branco" />

        {status === "ok" && <p className="rsvp__saudacao">{t.saudacao(convidado.nome)}</p>}

        <h2 ref={tituloRef} tabIndex={-1} className="rsvp__titulo">
          {titulo}
        </h2>
        {texto && <p className="rsvp__texto">{texto}</p>}

        {/* círculo girando (enviando) que se fecha e vira check (enviado) */}
        {status === "ok" && (fase === "enviando" || fase === "enviado") && (
          <Selo pronto={fase === "enviado"} />
        )}

        <div className="rsvp__status" role="status" aria-live="polite">
          {enviando ? t.enviando : ""}
        </div>

        {status === "ok" && fase === "pergunta" && (
          <div className="rsvp__botoes" role="group" aria-label={t.grupo}>
            <button
              type="button"
              className="rsvp__botao rsvp__botao--sim"
              onClick={() => responder("confirmado")}
            >
              {t.sim(plural)}
            </button>
            <button
              type="button"
              className="rsvp__botao rsvp__botao--nao"
              onClick={() => responder("nao_comparece")}
            >
              {t.nao(plural)}
            </button>
          </div>
        )}

        {fase === "erro" && status === "ok" && (
          <div className="rsvp__botoes">
            <button
              type="button"
              className="rsvp__botao rsvp__botao--sim"
              onClick={() => responder(resposta)}
            >
              {t.tentarDeNovo}
            </button>
            <button
              type="button"
              className="rsvp__botao rsvp__botao--suave"
              onClick={voltarParaPergunta}
            >
              {t.outraResposta}
            </button>
          </div>
        )}

        {fase === "enviado" && status === "ok" && (
          <button
            type="button"
            className="rsvp__botao rsvp__botao--suave"
            onClick={voltarParaPergunta}
          >
            {t.alterar}
          </button>
        )}

        {fase !== "enviado" && fase !== "enviando" && (
          <a
            className={`rsvp__botao ${status === "invalido" ? "rsvp__botao--sim" : "rsvp__botao--suave"}`}
            href={whats}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconeWhats />
            {status === "invalido" ? t.invalidoWhatsapp : t.whatsapp}
          </a>
        )}
      </div>
    </section>
  );
}

// status vem do useConvidado: "sem-codigo" | "carregando" | "ok" | "invalido"
export default function Rsvp({ status, convidado, variante = "padrao" }) {
  if (status !== "ok" && status !== "invalido") return null;
  return <RsvpCartao status={status} convidado={convidado} variante={variante} />;
}