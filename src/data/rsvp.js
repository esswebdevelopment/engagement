// Textos do RSVP. "p" = true quando o convite é para mais de uma pessoa.
// A variante "padrinhos" só sobrescreve o que for diferente da "padrao".
export const rsvpTextos = {
  padrao: {
    grupo: "Sua resposta",
    saudacao: (nome) => `Olá, ${nome}!`,
    pergunta: (p) => (p ? "Vocês poderão estar conosco?" : "Você poderá estar conosco?"),
    sim: (p) => (p ? "Sim, estaremos presentes!" : "Sim, estarei presente!"),
    nao: (p) =>
      p ? "Infelizmente, não poderemos comparecer." : "Infelizmente, não poderei comparecer.",
    enviando: "Enviando a sua resposta…",
    obrigadoSimTitulo: "Presença confirmada!",
    obrigadoSimTexto: (p) =>
      `Que alegria! A sua resposta foi registrada. Mal podemos esperar para celebrar com ${p ? "vocês" : "você"}.`,
    obrigadoNaoTitulo: "Resposta registrada",
    obrigadoNaoTexto: () =>
      "Sentiremos a sua falta, mas agradecemos de coração por nos avisar. A sua resposta foi registrada.",
    alterar: "Quero mudar a minha resposta",
    erroTitulo: "Não conseguimos registrar a sua resposta",
    erroTexto: "Pode ser a conexão. Tente de novo ou, se preferir, responda pelo WhatsApp.",
    tentarDeNovo: "Tentar de novo",
    outraResposta: "Escolher outra resposta",
    whatsapp: "Prefiro confirmar pelo WhatsApp",
    invalidoTitulo: "Não encontramos o seu convite",
    invalidoTexto:
      "O link pode estar incompleto. Fale conosco pelo WhatsApp que resolvemos rapidinho.",
    invalidoWhatsapp: "Falar pelo WhatsApp",
  },

  padrinhos: {
    pergunta: (p) =>
      p ? "Podemos contar com vocês nessa noite?" : "Podemos contar com você nessa noite?",
    sim: (p) => (p ? "Sim, estaremos ao lado de vocês!" : "Sim, estarei ao lado de vocês!"),
    obrigadoSimTitulo: "Que alegria ter vocês!",
    obrigadoSimTexto: () =>
      "A sua resposta foi registrada. Obrigado por fazerem parte da nossa história.",
  },
};