// Link do botão "Maps" e texto da imagem section-localizacao.svg (alt, para leitores de tela).
const evento = {
  alt: "Veridiana Higienópolis — São Paulo. 30 de Janeiro de 2027, às 19h. Rua Dona Veridiana, 661 — 01238-010.",
  rotuloLink: "Maps: abrir a localização no Google Maps",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Veridiana Pizzaria, Rua Dona Veridiana, 661, Higienópolis, São Paulo, 01238-010"
    ),
};

export default evento;