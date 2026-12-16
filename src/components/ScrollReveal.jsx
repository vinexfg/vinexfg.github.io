import { useEffect } from 'react';

// Elementos que ganham o fade-in ao se aproximarem da tela.
const SELETOR = 'main > section > *';

export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const alvos = Array.from(document.querySelectorAll(SELETOR)).filter(
      (elemento) =>
        elemento.tagName !== 'CANVAS' &&
        elemento.tagName !== 'DIALOG' &&
        !elemento.hidden &&
        !elemento.classList.contains('sr-only') &&
        !elemento.hasAttribute('data-no-reveal') &&
        getComputedStyle(elemento).display !== 'contents'
    );
    if (!alvos.length) return;

    const porPai = new Map();
    for (const elemento of alvos) {
      const pai = elemento.parentElement;
      const indice = porPai.get(pai) || 0;
      porPai.set(pai, indice + 1);
      elemento.style.setProperty('--reveal-delay', `${Math.min(indice, 2) * 70}ms`);
      elemento.classList.add('reveal');
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          entrada.target.classList.add('is-visible');
          observador.unobserve(entrada.target);
        }
      },
      // 18% extra embaixo: o elemento começa a aparecer antes de encostar na borda.
      { threshold: 0, rootMargin: '0px 0px 18% 0px' }
    );

    for (const elemento of alvos) observador.observe(elemento);

    return () => observador.disconnect();
  }, []);

  return null;
}
