import { useEffect, useState } from "react";
import { gerarId, decifrar } from "../utils/cripto.js";

// Lê o código do link (?c=codigo), sem diferenciar maiúsculas e espaços.
function lerCodigo() {
  const c = new URLSearchParams(window.location.search).get("c");
  return c ? c.trim().toLowerCase() : "";
}

// Procura o convite no arquivo criptografado e abre os dados com o código do link.
// Devolve { codigo, nome, plural } ou null se o código não existir.
async function procurar(codigo) {
  const { default: lista } = await import("../data/convidados.json");
  const id = await gerarId(codigo);
  const entrada = lista.find((e) => e.id === id);
  if (!entrada) return null;
  const dados = await decifrar(entrada, codigo);
  return { codigo, nome: dados.nome, plural: Boolean(dados.plural) };
}

// Devolve { status, codigo, convidado }.
//   status: "sem-codigo" | "carregando" | "ok" | "invalido"
// A lista só é baixada (import dinâmico) quando existe ?c= na URL.
export default function useConvidado() {
  const [estado, setEstado] = useState(() => {
    const codigo = lerCodigo();
    return { status: codigo ? "carregando" : "sem-codigo", codigo, convidado: null };
  });

  useEffect(() => {
    const { codigo } = estado;
    if (!codigo) return;
    let cancelado = false;

    procurar(codigo)
      .then((convidado) => {
        if (cancelado) return;
        setEstado((s) => ({ ...s, status: convidado ? "ok" : "invalido", convidado }));
      })
      .catch((erro) => {
        // código errado, arquivo ilegível ou navegador sem crypto.subtle (só existe em https/localhost)
        console.error("Convite:", erro);
        if (!cancelado) setEstado((s) => ({ ...s, status: "invalido" }));
      });

    return () => {
      cancelado = true;
    };
  }, [estado.codigo]);

  return estado;
}