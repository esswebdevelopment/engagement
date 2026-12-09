import { APPS_SCRIPT_URL } from "../config.js";

const chave = (codigo) => `rsvp:${codigo}`;

// Última resposta enviada com sucesso neste aparelho (para não perguntar de novo ao reabrir o link).
export function lerRespostaSalva(codigo) {
  try {
    return localStorage.getItem(chave(codigo));
  } catch {
    return null;
  }
}

function salvarResposta(codigo, resposta) {
  try {
    localStorage.setItem(chave(codigo), resposta);
  } catch {
    /* modo privado: tudo bem, só não lembra */
  }
}

async function tentar(payload, limiteMs) {
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), limiteMs);
  try {
    // Sem cabeçalho Content-Type: vira "text/plain", que não exige preflight (CORS) no Apps Script.
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify(payload),
      signal: controle.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const dados = await res.json();
    if (!dados.ok) throw new Error(dados.erro || "Falha ao registrar");
  } finally {
    clearTimeout(timer);
  }
}

// resposta: "confirmado" | "nao_comparece"
// Reenviar é seguro: o script atualiza a linha do mesmo código em vez de criar outra.
export async function enviarResposta({ codigo, nome, resposta }) {
  if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL.startsWith("COLE_AQUI")) {
    throw new Error("APPS_SCRIPT_URL não configurada em src/config.js");
  }

  const payload = { codigo, nome, resposta };
  let ultimoErro;
  for (let i = 0; i < 2; i++) {
    try {
      await tentar(payload, 12000);
      salvarResposta(codigo, resposta);
      return;
    } catch (erro) {
      ultimoErro = erro;
      if (i === 0) await new Promise((ok) => setTimeout(ok, 1200));
    }
  }
  throw ultimoErro;
}