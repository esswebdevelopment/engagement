// Fotos do slide da capa, na ordem em que aparecem.
//  src / srcSet = arquivos da foto (o navegador escolhe o tamanho certo)
//  posicao      = parte da foto que fica visível quando ela é cortada no celular
//                 (horizontal vertical, de 0% a 100%)
//  pb           = true deixa a foto em preto e branco
import hero from "../assets/hero.jpg";
import flores1200 from "../assets/slide-flores-1200.jpg";
import flores2000 from "../assets/slide-flores-2000.jpg";
import camera1200 from "../assets/slide-camera-1200.jpg";
import camera2000 from "../assets/slide-camera-2000.jpg";

export const slides = [
  { src: hero, posicao: "48% 50%" }, // foto de vocês dois
  {
    src: flores2000,
    srcSet: `${flores1200} 1200w, ${flores2000} 2000w`,
    posicao: "50% 55%",
  },
  {
    src: camera2000,
    srcSet: `${camera1200} 1200w, ${camera2000} 2000w`,
    posicao: "22% 36%", // mantém a câmera inteira no celular
    pb: false,
  },
];