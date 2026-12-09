import { WHATSAPP_NUMERO, EVENTO_RESUMO } from "../config.js";

// Link do WhatsApp com a mensagem já preenchida. "convidado" pode ser null (link sem convite válido).
export function linkWhatsApp(convidado) {
  let texto;
  if (convidado) {
    const p = convidado.plural;
    texto =
      `Olá! ${p ? "Aqui são" : "Aqui é"} ${convidado.nome}. ` +
      `${p ? "Preferimos confirmar nossa presença" : "Prefiro confirmar minha presença"} ` +
      `por aqui no noivado de A&E (${EVENTO_RESUMO}). ${p ? "Nossa" : "Minha"} resposta: `;
  } else {
    texto =
      "Olá! Recebi o convite do noivado de A&E, mas o meu link não abriu corretamente. Podem me ajudar?";
  }
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}