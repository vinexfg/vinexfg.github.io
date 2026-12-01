import { useLayoutEffect, useRef } from 'react';

export function Gallery({ images, onOpen, eager }) {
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
