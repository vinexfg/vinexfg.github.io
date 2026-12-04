import { useEffect, useRef } from 'react';

const TRAIL_LIMIT = 24; // pontos guardados
const TRAIL_AGE = 240; // ms até o rastro sumir
const HEAD_GLOW = 26; // raio do brilho da ponta

export function CursorGlow() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');


    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const root = document.documentElement;

    let largura = 0;
    let altura = 0;
    let raf = 0;
    let pintado = false;

    // Cores vindas do tema (styles.css): tinta do rastro, ponto e faísca central.
    let temaEscuro = null;
    let tinta = '29,91,214';
    let pontoCor = '#16459F';
    let faisca = '255,255,255';

    function lerTema() {
      const escuro = document.documentElement.dataset.theme === 'dark';
      if (escuro === temaEscuro) return;
      temaEscuro = escuro;
      const cs = getComputedStyle(document.documentElement);
      tinta = (cs.getPropertyValue('--cursor-ink') || tinta).trim() || tinta;
      pontoCor = (cs.getPropertyValue('--cursor-dot') || pontoCor).trim() || pontoCor;
      faisca = (cs.getPropertyValue('--cursor-spark') || faisca).trim() || faisca;
    }

    function dimensionar() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      largura = window.innerWidth;
      altura = window.innerHeight;
      canvas.width = Math.round(largura * dpr);
      canvas.height = Math.round(altura * dpr);
      canvas.style.width = `${largura}px`;
      canvas.style.height = `${altura}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pintado = false;
    }

    const pontos = [];
    let ponta = null;

    function mover(evento) {
      if (menosMovimento.matches || (evento.pointerType !== 'mouse' && evento.pointerType !== 'pen')) {
        saiu();
        return;
      }

      const agora = performance.now();
      ponta = { x: evento.clientX, y: evento.clientY };
      pontos.push({ x: evento.clientX, y: evento.clientY, t: agora });
      while (pontos.length > TRAIL_LIMIT) pontos.shift();
    }

    function saiu() {
      ponta = null;
      pontos.length = 0;
      root.classList.remove('has-glow-cursor');
      if (pintado) {
        ctx.clearRect(0, 0, largura, altura);
        pintado = false;
      }
    }

    function iniciouToque(evento) {
      if (evento.pointerType === 'touch') saiu();
    }

    function reta(a, b, cor, espessura) {
      ctx.strokeStyle = cor;
      ctx.lineWidth = espessura;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    function desenharPonta(x, y) {
      const brilho = ctx.createRadialGradient(x, y, 0, x, y, HEAD_GLOW);
      if (temaEscuro) {
        brilho.addColorStop(0, `rgba(${faisca}, .9)`);
        brilho.addColorStop(0.3, `rgba(${tinta}, .55)`);
        brilho.addColorStop(1, `rgba(${tinta}, 0)`);
      } else {
        brilho.addColorStop(0, `rgba(${tinta}, .28)`);
        brilho.addColorStop(0.35, `rgba(${tinta}, .16)`);
        brilho.addColorStop(1, `rgba(${tinta}, 0)`);
      }
      ctx.fillStyle = brilho;
      ctx.beginPath();
      ctx.arc(x, y, HEAD_GLOW, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pontoCor;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(${faisca}, .9)`;
      ctx.beginPath();
      ctx.arc(x - 0.8, y - 1, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    function quadro(agora) {
      raf = requestAnimationFrame(quadro);
      lerTema();

      while (pontos.length && agora - pontos[0].t > TRAIL_AGE) pontos.shift();
      const rastro = pontos.filter(p => agora - p.t <= TRAIL_AGE);

      if (!ponta && rastro.length < 2) {
        if (pintado) {
          ctx.clearRect(0, 0, largura, altura);
          pintado = false;
        }
        return;
      }

      ctx.clearRect(0, 0, largura, altura);
      pintado = true;
      // No escuro o brilho soma luz; no claro a tinta precisa cobrir o fundo.
      ctx.globalCompositeOperation = temaEscuro ? 'lighter' : 'source-over';

      for (let i = 1; i < rastro.length; i++) {
        const forca = i / rastro.length;
        const a = rastro[i - 1];
        const b = rastro[i];
        if (temaEscuro) {
          reta(a, b, `rgba(${tinta}, ${0.05 + forca * 0.14})`, 2 + forca * 15);
          reta(a, b, `rgba(${faisca}, ${0.06 + forca * 0.3})`, 0.6 + forca * 2.6);
        } else {
          reta(a, b, `rgba(${tinta}, ${0.04 + forca * 0.1})`, 2 + forca * 11);
          reta(a, b, `rgba(${tinta}, ${0.12 + forca * 0.45})`, 0.5 + forca * 2.2);
        }
      }

      if (ponta) desenharPonta(ponta.x, ponta.y);

      ctx.globalCompositeOperation = 'source-over';
      root.classList.add('has-glow-cursor');
    }

    dimensionar();
    window.addEventListener('resize', dimensionar);
    window.addEventListener('pointermove', mover, { passive: true });
    window.addEventListener('pointerdown', iniciouToque, { passive: true });
    document.addEventListener('pointerleave', saiu);
    window.addEventListener('blur', saiu);
    menosMovimento.addEventListener('change', saiu);
    raf = requestAnimationFrame(quadro);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', dimensionar);
      window.removeEventListener('pointermove', mover);
      window.removeEventListener('pointerdown', iniciouToque);
      document.removeEventListener('pointerleave', saiu);
      window.removeEventListener('blur', saiu);
      menosMovimento.removeEventListener('change', saiu);
      saiu();
    };
  }, []);

  return <canvas ref={canvasRef} className="glow-cursor" aria-hidden="true" />;
}
