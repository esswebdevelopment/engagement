// Criptografia dos convites (Web Crypto: AES-GCM + PBKDF2).
// Usado pelo site (para abrir o convite com o código do link) e pelo script
// scripts/gerar-convidados.mjs (para criar o convidados.json criptografado).
//
// Como funciona:
//  - o código do link NÃO fica no arquivo, só uma "impressão digital" dele (id);
//  - nome e demais dados ficam cifrados com uma chave derivada do código;
//  - sem o link do convidado, ninguém consegue ler o nome dele.

const enc = new TextEncoder();
const dec = new TextDecoder();
const ITERACOES = 120000;

const paraBase64 = (bytes) => btoa(String.fromCharCode(...bytes));
const deBase64 = (texto) => Uint8Array.from(atob(texto), (c) => c.charCodeAt(0));

// Identificador do convite (não permite recuperar o código na prática).
export async function gerarId(codigo) {
  const hash = await crypto.subtle.digest("SHA-256", enc.encode("convite-id:" + codigo));
  return [...new Uint8Array(hash)]
    .slice(0, 12)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function derivarChave(codigo, sal) {
  const base = await crypto.subtle.importKey("raw", enc.encode(codigo), "PBKDF2", false, [
    "deriveKey",
  ]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: sal, iterations: ITERACOES, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

// Usado só pelo script gerador.
export async function cifrar(dados, codigo) {
  const sal = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const chave = await derivarChave(codigo, sal);
  const cifrado = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    chave,
    enc.encode(JSON.stringify(dados))
  );
  return {
    id: await gerarId(codigo),
    s: paraBase64(sal),
    i: paraBase64(iv),
    d: paraBase64(new Uint8Array(cifrado)),
  };
}

// Abre uma entrada do convidados.json com o código do link.
// Lança erro se o código estiver errado.
export async function decifrar(entrada, codigo) {
  const chave = await derivarChave(codigo, deBase64(entrada.s));
  const aberto = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: deBase64(entrada.i) },
    chave,
    deBase64(entrada.d)
  );
  return JSON.parse(dec.decode(aberto));
}