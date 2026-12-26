import { useEffect } from 'react';

// Luz suave que segue o ponteiro dentro dos cards de projeto e de certificado.
// Só roda onde existe mouse fino: no toque não há hover.
const CARDS = '.project-card, .small-project-card, .cert-card';

export function CardSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let cardAtual = null;

    function mover(evento) {
      const card = evento.target.closest?.(CARDS);
      if (card !== cardAtual) cardAtual = card;
      if (!card) return;

      const caixa = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${evento.clientX - caixa.left}px`);
      card.style.setProperty('--my', `${evento.clientY - caixa.top}px`);
    }

    document.addEventListener('pointermove', mover, { passive: true });
    return () => document.removeEventListener('pointermove', mover);
  }, []);

  return null;
}
