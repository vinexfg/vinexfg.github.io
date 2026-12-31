import { useEffect } from 'react';

// Elementos que ganham a entrada ao se aproximarem da tela. Os containers de
// lista ficam de fora: quem entra em cascata são os itens de dentro deles.
const SELETOR = [
  'main > section > *',
  '.proj',
  '.experience-item',
  '.skill-card',
  '.cert-card',
  '.reading-now-list > li',
  '.reading-shelf .reading-head',
  '.reading-shelf .reading-takeaway',
  '.reading-shelf .reading-controls',
].join(',');

const CONTAINERS = new Set([
  'projects-list',
  'experience-list',
  'skills-grid',
  'certs-grid',
  'certs-extras',
  'reading-shelf',
  'reading-now-list',
]);

export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const alvos = Array.from(document.querySelectorAll(SELETOR)).filter(
      (elemento) =>
        elemento.tagName !== 'CANVAS' &&
        elemento.tagName !== 'DIALOG' &&
        !elemento.hidden &&
        !elemento.closest('[hidden]') &&
        !elemento.classList.contains('sr-only') &&
        !elemento.hasAttribute('data-no-reveal') &&
        getComputedStyle(elemento).display !== 'contents' &&
        !Array.from(elemento.classList).some((classe) => CONTAINERS.has(classe))
    );
    if (!alvos.length) return;

    // No celular a cascata é mais curta para a seção terminar de entrar logo.
    const passo = window.matchMedia('(max-width: 760px)').matches ? 45 : 65;
    const porPai = new Map();
    for (const elemento of alvos) {
      const pai = elemento.parentElement;
      const indice = porPai.get(pai) || 0;
      porPai.set(pai, indice + 1);
      elemento.style.setProperty('--reveal-delay', `${Math.min(indice, 3) * passo}ms`);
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
