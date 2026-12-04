import { useLayoutEffect, useRef } from 'react';

// Capturas aparecem com ~300px no celular e em duas colunas no desktop;
// as versoes de 640 e 960px evitam baixar o arquivo grande nesses casos.
const SIZES_SINGLE = '(max-width: 680px) 92vw, (max-width: 1100px) 88vw, 1040px';
const SIZES_PAIR = '(max-width: 680px) 46vw, (max-width: 1100px) 44vw, 520px';

function buildSrcSet(image) {
  const base = image.src.replace(/\.webp$/, '');
  const candidates = [];
  if (image.width > 640) candidates.push(`${base}-640.webp 640w`);
  if (image.width > 960) candidates.push(`${base}-960.webp 960w`);
  candidates.push(`${image.src} ${image.width}w`);
  return candidates.join(', ');
}

export function Gallery({ images, onOpen, eager }) {
  const sizes = images.length > 1 ? SIZES_PAIR : SIZES_SINGLE;

  return (
    <div className={images.length > 1 ? 'project-gallery' : undefined}>
      {images.map(image => (
        <figure className="project-figure" key={image.src}>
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
            <span>Ampliar imagem</span>
          </a>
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
        <form method="dialog">
          <button className="btn btn-outline" autoFocus>Fechar</button>
        </form>
      </div>
      {image && <img src={image.src} alt={image.alt} decoding="async" />}
    </dialog>
  );
}
