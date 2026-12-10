import { useEffect, useRef } from 'react';

const LINHAS = 24;
const COLUNAS_MAX = 72;
const ESPACO_PERTO = 12; // px entre pontos no horizonte
const ESPACO_LONGE = 96; // px entre pontos perto de quem olha

export function HeroGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    if (!canvas || !hero) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
    let largura = 0;
    let altura = 0;
    let raf = 0;
    let visivel = true;
    let fase = 0.35;
    let anterior = 0;

    const alvo = { x: 0.5, y: 0.5 };
    const suave = { x: 0.5, y: 0.5 };

    function dimensionar() {
      const caixa = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      largura = caixa.width;
      altura = caixa.height;
      canvas.width = Math.round(largura * dpr);
      canvas.height = Math.round(altura * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      desenhar();
    }

    function desenhar() {
      if (!largura || !altura) return;
      ctx.clearRect(0, 0, largura, altura);

      const horizonte = altura * (0.24 + (suave.y - 0.5) * 0.16);
      const chao = altura * 0.94;
      const span = Math.max(chao - horizonte, 1);
      const centroX = largura * (0.5 + (suave.x - 0.5) * 0.42);

      ctx.fillStyle = '#bcd7ff';

      for (let linha = 0; linha < LINHAS; linha++) {
        const p = (((linha + fase) % LINHAS) + LINHAS) % LINHAS / LINHAS;
        const y = horizonte + span * p * p;
        const profundidade = (y - horizonte) / span;
        const espaco = ESPACO_PERTO + ESPACO_LONGE * profundidade;
        const raio = 0.65 + 2.6 * profundidade;
        const alfa = 0.12 + 0.5 * profundidade;
        const colunas = Math.min(COLUNAS_MAX, Math.ceil(largura / espaco) + 2);
        const inicio = centroX - (colunas * espaco) / 2;

        ctx.globalAlpha = alfa;
        for (let coluna = 0; coluna < colunas; coluna++) {
          const x = inicio + coluna * espaco;
          if (x < -8 || x > largura + 8) continue;
          if (raio < 1.35) {
            ctx.fillRect(x, y, raio * 2, raio * 2);
          } else {
            ctx.beginPath();
            ctx.arc(x, y, raio, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.globalAlpha = 1;
    }

    let rodando = false;

    // A animação começa no primeiro movimento de mouse de verdade. A media
    // query "(hover: none)" erra em notebook com tela de toque no Windows.
    function iniciar() {
      if (rodando) return;
      rodando = true;
      anterior = 0;
      raf = requestAnimationFrame(quadro);
    }

    function quadro(agora) {
      raf = requestAnimationFrame(quadro);
      if (!visivel) return;
      const delta = anterior ? Math.min(agora - anterior, 64) : 16;
      anterior = agora;

      // Com "reduzir movimento" ligado, a grade não anda sozinha.
      if (!menosMovimento.matches) fase = (fase + delta * 0.00008) % LINHAS;
      suave.x += (alvo.x - suave.x) * 0.055;
      suave.y += (alvo.y - suave.y) * 0.055;
      desenhar();
    }

    function mirar(evento) {
      if (evento.pointerType === 'touch') return;
      const caixa = hero.getBoundingClientRect();
      alvo.x = Math.min(1, Math.max(0, (evento.clientX - caixa.left) / caixa.width));
      alvo.y = Math.min(1, Math.max(0, (evento.clientY - caixa.top) / caixa.height));
      iniciar();
    }

    dimensionar();
    if (window.matchMedia('(pointer: fine)').matches) {
      setTimeout(() => {
        if (!rodando) iniciar();
      }, 300);
    }
    const observador = new ResizeObserver(dimensionar);
    observador.observe(hero);

    const naTela = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
    }, { threshold: 0 });
    naTela.observe(hero);

    const eventosMove = 'PointerEvent' in window
      ? ['pointermove', 'pointerenter', 'mousemove', 'mouseenter', 'mouseover']
      : ['mousemove', 'mouseenter', 'mouseover'];
    for (const ev of eventosMove) {
      document.addEventListener(ev, mirar, { capture: true, passive: true });
      window.addEventListener(ev, mirar, { passive: true });
    }

    return () => {
      if (rodando) cancelAnimationFrame(raf);
      observador.disconnect();
      naTela.disconnect();
      for (const ev of eventosMove) {
        document.removeEventListener(ev, mirar, { capture: true });
        window.removeEventListener(ev, mirar);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-grid" aria-hidden="true" />;
}
