import { useEffect, useState } from "react";

// Lê o código do link (?c=codigo), sem diferenciar maiúsculas e espaços.
function lerCodigo() {
  const c = new URLSearchParams(window.location.search).get("c");
  return c ? c.trim().toLowerCase() : "";
}

function normalizar(g) {
  return {
    codigo: g.codigo.toLowerCase(),
    nome: g.nome,
    // "plural" pode vir no JSON; se não vier, deduz pelo nome ("Maria e José", "Família Souza")
    plural:
      typeof g.plural === "boolean" ? g.plural : /\s(e|&)\s|,|fam[ií]lia/i.test(g.nome),
    // padrinhos: /padrinh|madrinh/i.test(g.tipo || ""),
    // mensagem: g.mensagem || "",
  };
}

// Devolve { status, codigo, convidado }.
//   status: "sem-codigo" | "carregando" | "ok" | "invalido"
// O JSON da lista só é baixado (import dinâmico) quando existe ?c= na URL,
// então quem abre o site sem código não carrega a lista.
export default function useConvidado() {
  const [estado, setEstado] = useState(() => {
    const codigo = lerCodigo();
    return { status: codigo ? "carregando" : "sem-codigo", codigo, convidado: null };
  });

  useEffect(() => {
    const { codigo } = estado;
    if (!codigo) return;
    let cancelado = false;

    import("../data/convidados.json")
      .then((modulo) => {
        if (cancelado) return;
        const achado = modulo.default.find((g) => g.codigo.toLowerCase() === codigo);
        setEstado((s) => ({
          ...s,
          status: achado ? "ok" : "invalido",
          convidado: achado ? normalizar(achado) : null,
        }));
      })
      .catch(() => {
        if (!cancelado) setEstado((s) => ({ ...s, status: "invalido" }));
      });

    return () => {
      cancelado = true;
    };
  }, [estado.codigo]);

  return estado;
}