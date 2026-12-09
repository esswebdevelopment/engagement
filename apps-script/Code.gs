/**
 * RSVP do convite -> Google Planilha
 *
 * COMO INSTALAR (uma vez só):
 * 1. Crie uma Google Planilha nova (pode ficar vazia).
 * 2. Nela: Extensões > Apps Script. Apague o que estiver lá e cole TODO este arquivo. Salve.
 * 3. Implantar > Nova implantação > tipo "App da Web".
 *      Executar como: Eu
 *      Quem tem acesso: Qualquer pessoa
 * 4. Autorize quando o Google pedir e copie a "URL do app da Web".
 * 5. Cole essa URL em APPS_SCRIPT_URL no arquivo src/config.js do site.
 *
 * ATENÇÃO: se você alterar este código depois, faça Implantar > Gerenciar implantações >
 * editar (lápis) > Versão: "Nova versão". Sem isso a URL continua rodando o código antigo.
 *
 * A aba "Respostas" é criada sozinha na primeira resposta.
 */

const ABA = "Respostas";
const FUSO = "America/Sao_Paulo";
const CABECALHO = ["Código", "Nome", "Resposta", "Data e horário", "Envios"];
const RESPOSTAS = { confirmado: "Confirmado", nao_comparece: "Não poderá comparecer" };

// Opcional: lista de códigos aceitos (os mesmos do convidados.json). Com null, qualquer código bem formado passa.
// Ex.: const CODIGOS_VALIDOS = ["maria-jose", "tia-lia", "fam-souza"];
const CODIGOS_VALIDOS = null;

function doGet() {
  return json({ ok: true, servico: "rsvp" });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000); // evita duas respostas escrevendo ao mesmo tempo

    const dados = JSON.parse(e.postData.contents);
    const codigo = limpar(dados.codigo, 40).toLowerCase();
    const nome = limpar(dados.nome, 120);
    const resposta = RESPOSTAS[dados.resposta];

    if (!/^[a-z0-9_-]{2,40}$/.test(codigo)) throw new Error("Código inválido");
    if (!nome) throw new Error("Nome ausente");
    if (!resposta) throw new Error("Resposta inválida");
    if (CODIGOS_VALIDOS && CODIGOS_VALIDOS.indexOf(codigo) === -1) {
      throw new Error("Código desconhecido");
    }

    const aba = obterAba();
    const agora = Utilities.formatDate(new Date(), FUSO, "dd/MM/yyyy HH:mm:ss");

    // Procura se esse código já respondeu (resposta duplicada ou mudança de ideia)
    let linha = -1;
    const ultima = aba.getLastRow();
    if (ultima > 1) {
      const codigos = aba.getRange(2, 1, ultima - 1, 1).getValues();
      for (let i = 0; i < codigos.length; i++) {
        if (String(codigos[i][0]).toLowerCase() === codigo) {
          linha = i + 2;
          break;
        }
      }
    }

    if (linha === -1) {
      aba.appendRow([codigo, nome, resposta, agora, 1]);
    } else {
      const envios = Number(aba.getRange(linha, 5).getValue()) || 1;
      aba.getRange(linha, 2, 1, 4).setValues([[nome, resposta, agora, envios + 1]]);
    }

    return json({ ok: true });
  } catch (erro) {
    return json({ ok: false, erro: String(erro && erro.message ? erro.message : erro) });
  } finally {
    lock.releaseLock();
  }
}

function obterAba() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  let aba = planilha.getSheetByName(ABA);
  if (!aba) {
    aba = planilha.insertSheet(ABA);
    aba.appendRow(CABECALHO);
    aba.getRange(1, 1, 1, CABECALHO.length).setFontWeight("bold");
    aba.setFrozenRows(1);
    // Texto puro: impede o Sheets de converter códigos e datas
    aba.getRange("A:A").setNumberFormat("@");
    aba.getRange("D:D").setNumberFormat("@");
  }
  return aba;
}

// Corta o tamanho e evita que o Sheets interprete o texto como fórmula
function limpar(valor, max) {
  let s = String(valor == null ? "" : valor).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}