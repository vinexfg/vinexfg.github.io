import { useLayoutEffect, useRef } from 'react';

const MOBILE_SIZE = '(max-width: 680px) calc(100vw - 4rem)';
const SIZES_SINGLE = `${MOBILE_SIZE}, (max-width: 1200px) 42vw, 510px`;
const SIZES_PAIR = `${MOBILE_SIZE}, (max-width: 1200px) 20vw, 245px`;
const SIZES_FEATURED = `${MOBILE_SIZE}, (max-width: 1200px) 52vw, 630px`;

function buildSrcSet(image) {
  const base = image.src.replace(/\.webp$/, '');
  const candidates = [];
  if (image.width > 640) candidates.push(`${base}-640.webp 640w`);
  if (image.width > 960) candidates.push(`${base}-960.webp 960w`);
  candidates.push(`${image.src} ${image.width}w`);
  return candidates.join(', ');
}

export function Gallery({ images, onOpen, eager }) {
  const sizes = eager ? SIZES_FEATURED : images.length > 1 ? SIZES_PAIR : SIZES_SINGLE;
  const reduceMotion = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className={images.length > 1 ? 'project-gallery' : undefined}>
      {images.map((image, index) => (
        <figure className="project-figure" key={image.src}>
          {image.video ? (
            <div className="project-video-frame">
              <video
                className="project-video"
                src={image.video}
                poster={image.src}
                width={image.width}
                height={image.height}
                autoPlay={!reduceMotion}
                muted
                loop
                playsInline
                controls={reduceMotion}
                aria-label={image.alt}
              />
            </div>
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
              loading={eager ? 'eager' : 'lazy'}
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
