import { useEffect, useRef } from 'react';

// Cursor personalizado que só aparece em telas com mouse: um ponto firme, um
// anel que segue com atraso, uma aura de luz difusa e um foco menor. O anel
// cresce em links e botões, vira uma etiqueta em mídias ("Ver", "Arraste") e
// encolhe no clique. Em campos de texto e diálogos o cursor nativo volta.
// Não roda com "reduzir movimento" ligado.
const INTERATIVO = 'a, button, [role="button"], summary, label';
const MIDIA = '.project-image-link, .reading-stage';
const CAMPO = 'input, textarea, select, [contenteditable="true"], dialog[open], dialog[open] *';

export function CursorGlow() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const raiz = document.documentElement;
    const fino = window.matchMedia('(hover: hover) and (pointer: fine)');
    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');

    const aura = host.querySelector('.cursor-glow-aura');
    const foco = host.querySelector('.cursor-glow-foco');
    const anel = host.querySelector('.cursor-ring');
    const ponto = host.querySelector('.cursor-dot');
    const rotulo = host.querySelector('.cursor-label');
    if (!aura || !foco || !anel || !ponto || !rotulo) return;

    let alvoX = 0;
    let alvoY = 0;
    let auraX = 0;
    let auraY = 0;
    let focoX = 0;
    let focoY = 0;
    let anelX = 0;
    let anelY = 0;
    let pontoX = 0;
    let pontoY = 0;
    let raf = 0;
    let iniciado = false;
    let ultimo = 0;
    let rotuloAtual = '';

    const ativo = () => fino.matches && !menosMovimento.matches;

    function quadro(agora) {
      raf = 0;
      const dt = ultimo ? Math.min(agora - ultimo, 48) : 16.7;
      ultimo = agora;
      // Suavização proporcional ao tempo: igual em 60, 120 ou 144 Hz.
      const passo = (fator) => 1 - Math.pow(1 - fator, dt / 16.667);
      auraX += (alvoX - auraX) * passo(0.07);
      auraY += (alvoY - auraY) * passo(0.07);
      focoX += (alvoX - focoX) * passo(0.24);
      focoY += (alvoY - focoY) * passo(0.24);
      anelX += (alvoX - anelX) * passo(0.16);
      anelY += (alvoY - anelY) * passo(0.16);
      pontoX += (alvoX - pontoX) * passo(0.55);
      pontoY += (alvoY - pontoY) * passo(0.55);
      aura.style.transform = `translate3d(${auraX.toFixed(1)}px, ${auraY.toFixed(1)}px, 0)`;
      foco.style.transform = `translate3d(${focoX.toFixed(1)}px, ${focoY.toFixed(1)}px, 0)`;
      anel.style.transform = `translate3d(${anelX.toFixed(1)}px, ${anelY.toFixed(1)}px, 0)`;
      ponto.style.transform = `translate3d(${pontoX.toFixed(1)}px, ${pontoY.toFixed(1)}px, 0)`;
      const longe =
        Math.abs(alvoX - auraX) > 0.4 ||
        Math.abs(alvoY - auraY) > 0.4 ||
        Math.abs(alvoX - focoX) > 0.4 ||
        Math.abs(alvoY - focoY) > 0.4 ||
        Math.abs(alvoX - anelX) > 0.3 ||
        Math.abs(alvoY - anelY) > 0.3 ||
        Math.abs(alvoX - pontoX) > 0.3 ||
        Math.abs(alvoY - pontoY) > 0.3;
      if (longe) raf = requestAnimationFrame(quadro);
      else ultimo = 0;
    }

    function atualizarEstado(evento) {
      const el = evento?.target instanceof Element ? evento.target : null;
      let classe = '';
      let texto = '';
      if (el) {
        if (el.closest(CAMPO)) {
          classe = 'is-text';
        } else {
          const midia = el.closest(MIDIA);
          if (midia) {
            classe = 'is-media';
            texto = midia.classList.contains('reading-stage') ? 'Arraste' : 'Ver';
          } else if (el.closest(INTERATIVO)) {
            classe = 'is-link';
          }
        }
      }
      host.classList.toggle('is-link', classe === 'is-link');
      host.classList.toggle('is-media', classe === 'is-media');
      host.classList.toggle('is-text', classe === 'is-text');
      if (texto !== rotuloAtual) {
        rotuloAtual = texto;
        rotulo.textContent = texto;
      }
    }

    function mover(evento) {
      if (evento.pointerType === 'touch') return;
      if (!ativo()) return;
      alvoX = evento.clientX;
      alvoY = evento.clientY;
      if (!iniciado) {
        iniciado = true;
        auraX = focoX = anelX = pontoX = alvoX;
        auraY = focoY = anelY = pontoY = alvoY;
        host.classList.add('is-on');
      }
      atualizarEstado(evento);
      if (!raf) raf = requestAnimationFrame(quadro);
    }

    function pressionar(evento) {
      if (evento.pointerType === 'touch' || !ativo()) return;
      host.classList.add('is-down');
    }

    function soltar() {
      host.classList.remove('is-down');
    }

    function sair(evento) {
      if (evento.pointerType === 'touch') return;
      iniciado = false;
      host.classList.remove('is-on', 'is-down');
    }

    function sairDaJanela() {
      iniciado = false;
      host.classList.remove('is-on', 'is-down');
    }

    // Se a página rola sem o mouse sair do lugar, o alvo embaixo do cursor muda.
    function rolar() {
      if (!iniciado || !ativo()) return;
      atualizarEstado(document.elementFromPoint(alvoX, alvoY));
    }

    function aoMudarMidia() {
      if (ativo()) {
        raiz.classList.add('cursor-custom');
        return;
      }
      raiz.classList.remove('cursor-custom');
      host.classList.remove('is-on', 'is-down', 'is-link', 'is-media', 'is-text');
      cancelAnimationFrame(raf);
      raf = 0;
      ultimo = 0;
      iniciado = false;
    }

    aoMudarMidia();

    document.addEventListener('pointermove', mover, { passive: true });
    document.addEventListener('pointerdown', pressionar, { passive: true });
    document.addEventListener('pointerup', soltar, { passive: true });
    document.addEventListener('pointercancel', soltar, { passive: true });
    document.documentElement.addEventListener('pointerleave', sair);
    window.addEventListener('blur', sairDaJanela);
    window.addEventListener('scroll', rolar, { passive: true });
    fino.addEventListener('change', aoMudarMidia);
    menosMovimento.addEventListener('change', aoMudarMidia);

    return () => {
      cancelAnimationFrame(raf);
      raiz.classList.remove('cursor-custom');
      document.removeEventListener('pointermove', mover);
      document.removeEventListener('pointerdown', pressionar);
      document.removeEventListener('pointerup', soltar);
      document.removeEventListener('pointercancel', soltar);
      document.documentElement.removeEventListener('pointerleave', sair);
      window.removeEventListener('blur', sairDaJanela);
      window.removeEventListener('scroll', rolar);
      fino.removeEventListener('change', aoMudarMidia);
      menosMovimento.removeEventListener('change', aoMudarMidia);
    };
  }, []);

  return (
    <div ref={hostRef} className="cursor-glow" aria-hidden="true">
      <span className="cursor-glow-aura" />
      <span className="cursor-glow-foco" />
      <span className="cursor-dot" />
      <span className="cursor-ring">
        <span className="cursor-label" />
      </span>
    </div>
  );
}
