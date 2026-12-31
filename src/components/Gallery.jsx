import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const MOBILE_SIZE = '(max-width: 680px) calc(100vw - 4rem)';
const SIZES_SINGLE = `${MOBILE_SIZE}, (max-width: 1200px) 42vw, 510px`;
const SIZES_PAIR = `${MOBILE_SIZE}, (max-width: 1200px) 20vw, 245px`;
const SIZES_FEATURED = `${MOBILE_SIZE}, (max-width: 1200px) 52vw, 630px`;

// No celular (toque, tela estreita ou economia de dados), o vídeo não toca
// sozinho: fica o pôster e o botão de play. Assim os MP4 de abertura não
// baixam na primeira visita.
function modoLeve() {
  if (typeof window === 'undefined') return false;
  const toque = window.matchMedia?.('(hover: none), (pointer: coarse)').matches ?? false;
  const telaPequena = window.matchMedia?.('(max-width: 760px)').matches ?? false;
  const economia =
    (window.matchMedia?.('(prefers-reduced-data: reduce)').matches ?? false) ||
    (typeof navigator !== 'undefined' && navigator.connection?.saveData === true);
  return toque || telaPequena || economia;
}

function buildSrcSet(image) {
  const base = image.src.replace(/\.webp$/, '');
  const candidates = [];
  if (image.width > 640) candidates.push(`${base}-640.webp 640w`);
  if (image.width > 960) candidates.push(`${base}-960.webp 960w`);
  candidates.push(`${image.src} ${image.width}w`);
  return candidates.join(', ');
}

// Vídeo de abertura: o cartão mostra a captura do painel e só baixa o MP4
// quando a pessoa pede para ver. Sem controles nativos por cima do cartão.
function ProjectVideo({ image, sizes }) {
  const [ativo, setAtivo] = useState(false);
  const [tocando, setTocando] = useState(false);
  const frameRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!ativo) return;
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => setTocando(false));
  }, [ativo]);

  // Vídeo tocando fora da tela continua decodificando à toa: pausa ao sair.
  useEffect(() => {
    if (!ativo) return;
    const frame = frameRef.current;
    if (!frame || !('IntersectionObserver' in window)) return;
    const observador = new IntersectionObserver(([entrada]) => {
      const video = videoRef.current;
      if (video && !entrada.isIntersecting && !video.paused) video.pause();
    }, { threshold: 0 });
    observador.observe(frame);
    return () => observador.disconnect();
  }, [ativo]);

  function alternar() {
    if (!ativo) {
      setTocando(true);
      setAtivo(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <div className="project-video-frame" ref={frameRef}>
      {ativo ? (
        <video
          ref={videoRef}
          className="project-video"
          src={image.video}
          poster={image.src}
          width={image.width}
          height={image.height}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-label={image.alt}
          onPlay={() => setTocando(true)}
          onPause={() => setTocando(false)}
        />
      ) : (
        <img
          className="project-video"
          src={image.src}
          srcSet={buildSrcSet(image)}
          sizes={sizes}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
        />
      )}
      <button
        type="button"
        className="video-toggle"
        data-playing={tocando || undefined}
        aria-label={tocando ? `Pausar: ${image.caption}` : `Ver em vídeo: ${image.caption}`}
        onClick={alternar}
      >
        <span className="video-toggle-icon" aria-hidden="true">
          {tocando ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><rect x="1.5" y="1" width="3" height="10" rx="1"/><rect x="7.5" y="1" width="3" height="10" rx="1"/></svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M2.5 1.3a.8.8 0 0 1 1.2-.7l7 4.7a.8.8 0 0 1 0 1.4l-7 4.7a.8.8 0 0 1-1.2-.7V1.3Z"/></svg>
          )}
        </span>
        <span>{tocando ? 'Pausar' : 'Ver abertura'}</span>
      </button>
    </div>
  );
}

export function Gallery({ images, onOpen, eager }) {
  const sizes = eager ? SIZES_FEATURED : images.length > 1 ? SIZES_PAIR : SIZES_SINGLE;
  const leve = modoLeve();

  return (
    <div className={images.length > 1 ? 'project-gallery' : undefined}>
      {images.map((image, index) => (
        <figure className="project-figure" key={image.src}>
          {image.video ? (
            <ProjectVideo image={image} sizes={sizes} />
          ) : (
          <a
            className="project-image-link"
            href={image.src}
            aria-haspopup="dialog"
            aria-label={`Ampliar imagem: ${image.caption}`}
            onClick={event => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onOpen(image, event.currentTarget);
            }}
          >
            <img
              src={image.src}
              srcSet={buildSrcSet(image)}
              sizes={sizes}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading={eager && !leve ? 'eager' : 'lazy'}
              decoding="async"
            />
            <span className="project-image-zoom">Ampliar imagem</span>
            {index > 0 && <span className="project-image-secondary">Ver imagem: {image.caption}</span>}
          </a>
          )}
          <figcaption>{image.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ImageDialog({ image, onClose }) {
  const dialog = useRef(null);

  useLayoutEffect(() => {
    if (image && !dialog.current.open) dialog.current.showModal();
  }, [image]);

  return (
    <dialog ref={dialog} className="image-dialog" aria-labelledby="projectImageTitle" onClose={onClose}>
      <div className="image-dialog-header">
        <h2 className="project-name" id="projectImageTitle">{image?.caption}</h2>
        <div className="image-dialog-actions">
          {image && <a className="btn btn-outline" href={image.src} target="_blank" rel="noopener">Ver em tamanho original</a>}
          <form method="dialog">
            <button className="btn btn-outline" autoFocus>Fechar</button>
          </form>
        </div>
      </div>
      {image && <img src={image.src} alt={image.alt} decoding="async" />}
    </dialog>
  );
}
