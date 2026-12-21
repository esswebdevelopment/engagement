import "../styles/arte.css";

// Mostra uma imagem de texto exportada do Figma (SVG).
// largura/altura = tamanho do SVG no Figma (veja o <svg width height> no começo do arquivo).
// link (opcional) = área clicável por cima de um botão desenhado na imagem,
//   medida em pixels do Figma: { href, rotulo, x, y, w, h }.
export default function Arte({ src, alt, largura, altura, link }) {
  return (
    <div className="arte" style={{ "--w": largura }}>
      <img className="arte__img" src={src} alt={alt} width={largura} height={altura} />

      {link && (
        <a
          className="arte__link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.rotulo}
          style={{
            left: `${(link.x / largura) * 100}%`,
            top: `${(link.y / altura) * 100}%`,
            width: `${(link.w / largura) * 100}%`,
            height: `${(link.h / altura) * 100}%`,
          }}
        />
      )}
    </div>
  );
}