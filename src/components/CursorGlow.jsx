import { useEffect, useRef } from 'react';

// Halo de luz suave que segue o ponteiro com um pouco de atraso: uma aura
// grande e difusa e um foco menor e mais rápido. Só aparece em telas com
// mouse, some quando o ponteiro sai da janela e não roda com "reduzir
// movimento" ligado.
export function CursorGlow() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const fino = window.matchMedia('(hover: hover) and (pointer: fine)');
    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fino.matches || menosMovimento.matches) return;

    const aura = host.querySelector('.cursor-glow-aura');
    const foco = host.querySelector('.cursor-glow-foco');
    if (!aura || !foco) return;

    let alvoX = 0;
    let alvoY = 0;
    let auraX = 0;
    let auraY = 0;
    let focoX = 0;
    let focoY = 0;
    let raf = 0;
    let iniciado = false;

    function quadro() {
      raf = 0;
      auraX += (alvoX - auraX) * 0.07;
      auraY += (alvoY - auraY) * 0.07;
      focoX += (alvoX - focoX) * 0.24;
      focoY += (alvoY - focoY) * 0.24;
      aura.style.transform = `translate3d(${auraX.toFixed(1)}px, ${auraY.toFixed(1)}px, 0)`;
      foco.style.transform = `translate3d(${focoX.toFixed(1)}px, ${focoY.toFixed(1)}px, 0)`;
      const longe =
        Math.abs(alvoX - auraX) > 0.4 ||
        Math.abs(alvoY - auraY) > 0.4 ||
        Math.abs(alvoX - focoX) > 0.4 ||
        Math.abs(alvoY - focoY) > 0.4;
      if (longe) raf = requestAnimationFrame(quadro);
    }

    function mover(evento) {
      if (evento.pointerType === 'touch') return;
      if (menosMovimento.matches || !fino.matches) return;
      alvoX = evento.clientX;
      alvoY = evento.clientY;
      if (!iniciado) {
        iniciado = true;
        auraX = focoX = alvoX;
        auraY = focoY = alvoY;
        host.classList.add('is-on');
      }
      if (!raf) raf = requestAnimationFrame(quadro);
    }

    function sair(evento) {
      if (evento.pointerType === 'touch') return;
      host.classList.remove('is-on');
    }

    document.addEventListener('pointermove', mover, { passive: true });
    document.documentElement.addEventListener('pointerleave', sair);
    window.addEventListener('blur', sair);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', mover);
      document.documentElement.removeEventListener('pointerleave', sair);
      window.removeEventListener('blur', sair);
    };
  }, []);

  return (
    <div ref={hostRef} className="cursor-glow" aria-hidden="true">
      <span className="cursor-glow-aura" />
      <span className="cursor-glow-foco" />
    </div>
  );
}
