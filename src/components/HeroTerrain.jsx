import { useEffect, useRef } from 'react';

// Curvas de relevo desenhadas no canvas: linhas finas que ondulam devagar,
// levantam perto do ponteiro e ganham uma retícula de mira que segue o mouse,
// como um mapa topográfico vivo. Pausam fora da tela e ficam paradas com
// "reduzir movimento" ligado.
const LINHAS = 24;
const PASSO = 14;

export function HeroTerrain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
    let dpr = 1;
    let largura = 0;
    let altura = 0;
    let raf = 0;
    let rodando = false;
    let visivel = true;
    let t = 0;
    let anterior = 0;
    let ultimoDesenho = 0;
    let leve = false;
    let linhas = LINHAS;
    let passo = PASSO;

    const alvo = { x: 0.74, y: 0.44 };
    const suave = { x: 0.74, y: 0.44 };

    function dimensionar() {
      const caixa = host.getBoundingClientRect();
      largura = Math.max(1, caixa.width);
      altura = Math.max(1, caixa.height);
      // No celular, um pixel de canvas vale 1,5 (em vez de 2): a linha fina
      // continua nítida e o desenho fica bem mais leve.
      leve = largura < 768;
      linhas = leve ? 12 : LINHAS;
      passo = leve ? 20 : PASSO;
      dpr = Math.min(window.devicePixelRatio || 1, leve ? 1.5 : 2);
      canvas.width = Math.round(largura * dpr);
      canvas.height = Math.round(altura * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      desenhar();
    }

    function desenhar() {
      ctx.clearRect(0, 0, largura, altura);
      const mx = suave.x * largura;
      const my = suave.y * altura;
      const focoX = largura * 0.17;
      const focoY = altura * 0.26;

      // Em tela estreita, menos linhas e pontos mais espaçados: mesmo
      // relevo, menos trabalho por quadro.

      for (let i = 0; i < linhas; i++) {
        const p = i / (linhas - 1);
        const base = altura * (0.26 + 0.78 * p);
        const amp = 5 + 32 * p;
        const alfa = 0.07 + 0.22 * p;

        ctx.beginPath();
        for (let x = -24; x <= largura + 24; x += passo) {
          const u = x / largura;
          let y = base
            + amp * Math.sin(u * 5.1 + t * 0.32 + i * 0.44)
            + amp * 0.42 * Math.sin(u * 11.3 - t * 0.2 + i * 1.15)
            + amp * 0.16 * Math.sin(u * 22.5 + t * 0.44 + i * 2.1);

          // Colina que segue o ponteiro.
          const dx = (x - mx) / focoX;
          const dy = (base - my) / focoY;
          y -= 58 * Math.exp(-(dx * dx + dy * dy) * 0.5) * (0.35 + 0.65 * p);

          if (x <= -24) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(228, 236, 255, ${alfa})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

    }

    function quadro(agora) {
      raf = requestAnimationFrame(quadro);
      if (!visivel || document.hidden) {
        anterior = agora;
        return;
      }
      // No celular o desenho roda a ~30 quadros por segundo: o ondular é
      // lento, então o olho não nota a diferença e a bateria agradece.
      if (leve && agora - ultimoDesenho < 31) return;
      ultimoDesenho = agora;
      const delta = anterior ? Math.min(agora - anterior, 50) : 16;
      anterior = agora;
      t += delta / 1000;
      suave.x += (alvo.x - suave.x) * 0.05;
      suave.y += (alvo.y - suave.y) * 0.05;
      desenhar();
    }

    function iniciar() {
      if (rodando || menosMovimento.matches) return;
      rodando = true;
      anterior = 0;
      raf = requestAnimationFrame(quadro);
    }

    function parar() {
      if (!rodando) return;
      rodando = false;
      cancelAnimationFrame(raf);
    }

    function mirar(evento) {
      if (evento.pointerType === 'touch') return;
      const caixa = host.getBoundingClientRect();
      alvo.x = Math.min(1, Math.max(0, (evento.clientX - caixa.left) / caixa.width));
      alvo.y = Math.min(1, Math.max(0, (evento.clientY - caixa.top) / caixa.height));
      if (menosMovimento.matches) {
        suave.x = alvo.x;
        suave.y = alvo.y;
        desenhar();
      } else {
        iniciar();
      }
    }

    function sair(evento) {
      if (evento.pointerType === 'touch') return;
      if (menosMovimento.matches) desenhar();
    }

    function mudarMovimento() {
      if (menosMovimento.matches) {
        parar();
        suave.x = alvo.x;
        suave.y = alvo.y;
        desenhar();
      } else {
        iniciar();
      }
    }

    dimensionar();
    const redimensionar = new ResizeObserver(dimensionar);
    redimensionar.observe(host);

    const naTela = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
      // Fora da tela, o desenho para de verdade: no celular isso poupa
      // bateria enquanto a pessoa rola o resto da página.
      if (visivel) iniciar();
      else parar();
    }, { threshold: 0, rootMargin: '80px 0px' });
    naTela.observe(host);

    if (menosMovimento.addEventListener) menosMovimento.addEventListener('change', mudarMovimento);
    else if (menosMovimento.addListener) menosMovimento.addListener(mudarMovimento);

    host.addEventListener('pointermove', mirar, { passive: true });
    host.addEventListener('pointerleave', sair, { passive: true });
    iniciar();

    return () => {
      parar();
      redimensionar.disconnect();
      naTela.disconnect();
      host.removeEventListener('pointermove', mirar);
      host.removeEventListener('pointerleave', sair);
      if (menosMovimento.removeEventListener) menosMovimento.removeEventListener('change', mudarMovimento);
      else if (menosMovimento.removeListener) menosMovimento.removeListener(mudarMovimento);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-terrain" aria-hidden="true" />;
}
