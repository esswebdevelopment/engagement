// Gera o src/data/convidados.json CRIPTOGRAFADO e a lista de links dos convidados.
//
// Uso (na pasta do projeto):   node scripts/gerar-convidados.mjs
//
// Arquivos:
//   scripts/convidados.privado.json  (SEU, com os nomes e códigos; não vai para o GitHub)
//   scripts/links.privado.txt        (SEU, links para enviar; não vai para o GitHub)
//   src/data/convidados.json         (gerado, criptografado; este sim vai para o site)
//
// Para adicionar um convidado: acrescente { "nome": "Fulano e Sicrana", "plural": true }
// em convidados.privado.json (sem "codigo") e rode o script de novo.
// Os códigos que já existem NUNCA mudam, então os links já enviados continuam valendo.

import { readFile, writeFile } from "node:fs/promises";
import { randomInt, webcrypto } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Node antigo não tem o "crypto" global: garante antes de carregar o módulo
globalThis.crypto ??= webcrypto;
const { cifrar } = await import("../src/utils/cripto.js");

const SITE = "https://anaeerick.vercel.app";
const ALFABETO = "abcdefghjkmnpqrstuvwxyz23456789"; // sem i, l, o, 0, 1 (confundem)
const TAMANHO_CODIGO = 12;

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const ARQ_PRIVADO = join(raiz, "scripts", "convidados.privado.json");
const ARQ_LINKS = join(raiz, "scripts", "links.privado.txt");
const ARQ_SAIDA = join(raiz, "src", "data", "convidados.json");

function novoCodigo(usados) {
  let codigo;
  do {
    codigo = Array.from({ length: TAMANHO_CODIGO }, () => ALFABETO[randomInt(ALFABETO.length)]).join("");
  } while (usados.has(codigo));
  return codigo;
}

function deduzirPlural(nome) {
  return /\s(e|&)\s|,|fam[ií]lia/i.test(nome);
}

const lista = JSON.parse(await readFile(ARQ_PRIVADO, "utf8"));

// validações
const usados = new Set();
for (const c of lista) {
  if (typeof c.nome !== "string" || !c.nome.trim()) {
    throw new Error("Há um convidado sem nome em convidados.privado.json");
  }
  if (c.codigo) {
    if (!/^[a-z0-9_-]{2,40}$/.test(c.codigo)) {
      throw new Error(`Código inválido para "${c.nome}": use só letras minúsculas, números e hífen`);
    }
    if (usados.has(c.codigo)) throw new Error(`Código repetido: ${c.codigo}`);
    usados.add(c.codigo);
  }
}

// códigos novos só para quem ainda não tem
let novos = 0;
for (const c of lista) {
  if (!c.codigo) {
    c.codigo = novoCodigo(usados);
    usados.add(c.codigo);
    novos++;
  }
  if (typeof c.plural !== "boolean") c.plural = deduzirPlural(c.nome);
}
await writeFile(ARQ_PRIVADO, JSON.stringify(lista, null, 2) + "\n", "utf8");

// criptografa (ordem embaralhada pelo id: o arquivo não revela a ordem da sua lista)
const entradas = await Promise.all(
  lista.map((c) => cifrar({ nome: c.nome.trim(), plural: c.plural }, c.codigo))
);
entradas.sort((a, b) => a.id.localeCompare(b.id));
await writeFile(
  ARQ_SAIDA,
  "[\n" + entradas.map((e) => "  " + JSON.stringify(e)).join(",\n") + "\n]\n",
  "utf8"
);

// links para enviar + lista opcional para o Apps Script (CODIGOS_VALIDOS)
const linhas = lista.map((c, i) => `${i + 1} - ${c.nome}\n    ${SITE}/?c=${c.codigo}`);
const apps = `const CODIGOS_VALIDOS = [${lista.map((c) => `"${c.codigo}"`).join(", ")}];`;
await writeFile(
  ARQ_LINKS,
  linhas.join("\n\n") + "\n\n--- Opcional: cole no Code.gs do Apps Script (troque a linha CODIGOS_VALIDOS) ---\n" + apps + "\n",
  "utf8"
);

console.log(`OK: ${lista.length} convidados (${novos} código(s) novo(s)).`);
console.log("  -> src/data/convidados.json (criptografado)");
console.log("  -> scripts/links.privado.txt (links para enviar)");