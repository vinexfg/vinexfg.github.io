import { useEffect } from 'react';

// Efeitos que seguem o ponteiro: tilt 3D + brilho nas mídias de projeto,
// brilho nos cards e uma paralaxe leve no hero. Só roda com mouse fino e
// desliga sozinho com "reduzir movimento" ligado (no celular nem escuta).
const MIDIA = '.project-image-link, .project-video-frame';
const BRILHO = '.cert-card:not(.cert-card-static), .reading-now-card';

export function PointerFX() {
  useEffect(() => {
    const fino = window.matchMedia('(hover: hover) and (pointer: fine)');
    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
    let tilt = null;
    let brilho = null;
    let hero = null;

    const ativo = () => fino.matches && !menosMovimento.matches;

    function limparTilt() {
      if (!tilt) return;
      tilt.classList.remove('is-tilting');
      tilt.style.removeProperty('--rx');
      tilt.style.removeProperty('--ry');
      tilt.style.removeProperty('--mx');
      tilt.style.removeProperty('--my');
      tilt = null;
    }

    function limparBrilho() {
      if (!brilho) return;
      brilho.style.removeProperty('--mx');
      brilho.style.removeProperty('--my');
      brilho = null;
    }

    function limpar() {
      limparTilt();
      limparBrilho();
      if (hero) {
        hero.style.removeProperty('--hx');
        hero.style.removeProperty('--hy');
      }
    }

    function mover(evento) {
      if (evento.pointerType === 'touch') return;
      if (!ativo()) {
        limpar();
        return;
      }

      // Paralaxe do hero: só calcula enquanto o ponteiro está sobre ele.
      const secaoHero = document.getElementById('hero');
      if (secaoHero) {
        hero = secaoHero;
        const caixa = secaoHero.getBoundingClientRect();
        if (evento.clientY >= caixa.top && evento.clientY <= caixa.bottom) {
          hero.style.setProperty('--hx', ((evento.clientX - caixa.left) / caixa.width - 0.5).toFixed(3));
          hero.style.setProperty('--hy', ((evento.clientY - caixa.top) / caixa.height - 0.5).toFixed(3));
        } else if (hero.style.getPropertyValue('--hx')) {
          hero.style.removeProperty('--hx');
          hero.style.removeProperty('--hy');
        }
      }

      // Tilt + brilho nas mídias de projeto.
      const alvoTilt = evento.target?.closest?.(MIDIA) || null;
      if (alvoTilt !== tilt) {
        limparTilt();
        if (alvoTilt) {
          tilt = alvoTilt;
          tilt.classList.add('is-tilting');
        }
      }
      if (tilt) {
        const caixa = tilt.getBoundingClientRect();
        const px = (evento.clientX - caixa.left) / caixa.width;
        const py = (evento.clientY - caixa.top) / caixa.height;
        tilt.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        tilt.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        tilt.style.setProperty('--ry', `${((px - 0.5) * 8).toFixed(2)}deg`);
        tilt.style.setProperty('--rx', `${((0.5 - py) * 6).toFixed(2)}deg`);
      }

      // Brilho nos cards.
      const alvoBrilho = evento.target?.closest?.(BRILHO) || null;
      if (alvoBrilho !== brilho) {
        limparBrilho();
        brilho = alvoBrilho;
      }
      if (brilho) {
        const caixa = brilho.getBoundingClientRect();
        brilho.style.setProperty('--mx', `${(evento.clientX - caixa.left).toFixed(1)}px`);
        brilho.style.setProperty('--my', `${(evento.clientY - caixa.top).toFixed(1)}px`);
      }
    }

    function sairJanela() {
      limpar();
    }

    function desligar() {
      document.removeEventListener('pointermove', mover);
      document.documentElement.removeEventListener('pointerleave', sairJanela);
      window.removeEventListener('blur', sairJanela);
      limpar();
    }

    function ligar() {
      if (!ativo()) {
        desligar();
        return;
      }
      document.addEventListener('pointermove', mover, { passive: true });
      document.documentElement.addEventListener('pointerleave', sairJanela);
      window.addEventListener('blur', sairJanela);
    }

    ligar();
    fino.addEventListener('change', ligar);
    menosMovimento.addEventListener('change', ligar);

    return () => {
      desligar();
      fino.removeEventListener('change', ligar);
      menosMovimento.removeEventListener('change', ligar);
    };
  }, []);

  return null;
}
