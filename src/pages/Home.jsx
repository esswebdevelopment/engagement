import Header from "../components/Header.jsx";
import MusicToggle from "../components/MusicToggle.jsx";
import Transicao from "../components/Transicao.jsx";
import Boasvindas from "../components/Boasvindas.jsx";
import Evento from "../components/Evento.jsx";
import hero from "../assets/hero.jpg";
import useConvidado from "../hooks/useConvidado.js";
import Padrinhos from "../components/Padrinhos.jsx";
import Rsvp from "../components/Rsvp.jsx";
import tituloDesktop from "../assets/We Will Have Our Engagement. Home.svg";
import tituloMobile from "../assets/We Will Have Our Engagement..svg";
import "../styles/home.css";

export default function Home({ entered, music }) {

  const { status, convidado } = useConvidado();
  const padrinhos = Boolean(convidado?.padrinhos);

  return (
    <>
      <section
        className={`hero ${entered ? "hero--revealed" : ""}`}
        aria-labelledby="home-title"
      >
        <img className="hero__image" src={hero} alt="" fetchPriority="high" />
        <div className="hero__shade" aria-hidden="true" />

        <Header />
        <MusicToggle
          playing={music.playing}
          onToggle={music.playing ? music.stop : music.start}
        />

        <h1 id="home-title" className="hero__title">
          {/* a partir de 900px: letreiro em 2 linhas; abaixo disso: versão em linhas quebradas */}
          <picture>
            <source media="(min-width: 900px)" srcSet={tituloDesktop} />
            <img src={tituloMobile} alt="We Will Have Our Engagement." />
          </picture>
        </h1>
      </section>

      {/* tudo que vem depois da capa fica aqui dentro: o fundo cobre a hero,
          que continua "presa" atrás durante a rolagem */}
      <div className="pagina">
        {padrinhos && <Padrinhos convidado={convidado} />}
        {/* seção branca fica parada e a vermelha entra da esquerda para a direita */}
        <Transicao fundo={<Boasvindas />} painel={<Evento />} />
        <Rsvp status={status} convidado={convidado} variante={padrinhos ? "padrinhos" : "padrao"} />
      </div>
    </>
  );
}