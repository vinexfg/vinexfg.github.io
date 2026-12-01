import { useEffect, useRef } from 'react';

const LINHAS = 18;
const ESPACO_HORIZONTE = 22; // px entre pontos no horizonte
const ESPACO_ATE_PERTO = 150; // px entre pontos perto de quem olha

export function SiteGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const raiz = document.documentElement;
    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');

    let largura = 0;
    let altura = 0;
    let raf = 0;
    let fase = 0.42;
    let anterior = 0;
    let tinta = '18,84,58';
    let forca = 0.16;

    const alvo = { x: 0.5, y: 0.5 };
    const suave = { x: 0.5, y: 0.5 };

    function lerTema() {
      const estilo = getComputedStyle(raiz);
      tinta = estilo.getPropertyValue('--grid-rgb').trim() || '18,84,58';
      forca = parseFloat(estilo.getPropertyValue('--grid-alpha')) || 0.16;
    }

    function dimensionar() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      largura = window.innerWidth;
      altura = window.innerHeight;
      canvas.width = Math.round(largura * dpr);
      canvas.height = Math.round(altura * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      desenhar();
    }

    function desenhar() {
      if (!largura || !altura) return;
      ctx.clearRect(0, 0, largura, altura);

      const horizonte = altura * (0.1 + (suave.y - 0.5) * 0.05);
      const chao = altura * 1.04;
      const span = Math.max(chao - horizonte, 1);
      const centroX = largura * (0.5 + (suave.x - 0.5) * 0.1);
      const colunasMax = Math.ceil(largura / ESPACO_HORIZONTE) + 2;

      ctx.fillStyle = `rgb(${tinta})`;

      for (let linha = 0; linha < LINHAS; linha++) {
        const p = ((((linha + fase) % LINHAS) + LINHAS) % LINHAS) / LINHAS;
        const y = horizonte + span * p * p;
        if (y > altura + 6) continue;
        const profundidade = (y - horizonte) / span;
        const espaco = ESPACO_HORIZONTE + ESPACO_ATE_PERTO * profundidade;
        const raio = 0.6 + 2 * profundidade;
        const colunas = Math.min(colunasMax, Math.ceil(largura / espaco) + 2);
        const inicio = centroX - (colunas * espaco) / 2;

        ctx.globalAlpha = forca * (0.12 + 0.88 * profundidade);
        for (let coluna = 0; coluna < colunas; coluna++) {
          const x = inicio + coluna * espaco;
          if (x < -8 || x > largura + 8) continue;
          if (raio < 1.2) {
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

    function quadro(agora) {
      raf = requestAnimationFrame(quadro);
      const delta = anterior ? Math.min(agora - anterior, 64) : 16;
      anterior = agora;

      fase = (fase + delta * 0.00004) % LINHAS;
      suave.x += (alvo.x - suave.x) * 0.04;
      suave.y += (alvo.y - suave.y) * 0.04;
      desenhar();
    }

    function mirar(evento) {
      alvo.x = Math.min(1, Math.max(0, evento.clientX / Math.max(largura, 1)));
      alvo.y = Math.min(1, Math.max(0, evento.clientY / Math.max(altura, 1)));
    }

    lerTema();
    dimensionar();
    window.addEventListener('resize', dimensionar);

    const tema = new MutationObserver(() => {
      lerTema();
      desenhar();
    });
    tema.observe(raiz, { attributes: true, attributeFilter: ['data-theme'] });

    if (menosMovimento.matches) {
      return () => {
        window.removeEventListener('resize', dimensionar);
        tema.disconnect();
      };
    }

    window.addEventListener('pointermove', mirar, { passive: true });
    raf = requestAnimationFrame(quadro);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', dimensionar);
      window.removeEventListener('pointermove', mirar);
      tema.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="site-grid" aria-hidden="true" />;
}
