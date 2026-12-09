import { useEffect, useRef } from 'react';

const LINHAS = 18;
const ESPACO_HORIZONTE = 22; // px entre pontos no horizonte
const ESPACO_ATE_PERTO = 150; // px entre pontos perto de quem olha
const RAIO_LUZ = 260; // alcance do brilho ao redor do cursor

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
    let forca = 0.11;

    const alvo = { x: 0.5, y: 0.5 };
    const suave = { x: 0.5, y: 0.5 };
    const ponteiro = { x: 0, y: 0, ativo: false };

    function lerTema() {
      const estilo = getComputedStyle(raiz);
      tinta = estilo.getPropertyValue('--grid-rgb').trim() || '18,84,58';
      forca = parseFloat(estilo.getPropertyValue('--grid-alpha')) || 0.11;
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
        const colunas = Math.min(colunasMax, Math.ceil(largura / espaco) + 2);
        const inicio = centroX - (colunas * espaco) / 2;
        const base = forca * (0.12 + 0.88 * profundidade);
        const raioBase = 0.6 + 2 * profundidade;

        for (let coluna = 0; coluna < colunas; coluna++) {
          const x = inicio + coluna * espaco;
          if (x < -8 || x > largura + 8) continue;

          let brilho = 0;
          if (ponteiro.ativo) {
            const dx = x - ponteiro.x;
            const dy = y - ponteiro.y;
            const distancia = Math.sqrt(dx * dx + dy * dy);
            if (distancia < RAIO_LUZ) {
              const perto = 1 - distancia / RAIO_LUZ;
              brilho = perto * perto * 0.5;
            }
          }

          const raio = raioBase + brilho * 2.4;
          ctx.globalAlpha = Math.min(1, base + brilho);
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

    let rodando = false;

    // A animação começa no primeiro movimento de mouse de verdade. Antes disso
    // fica o desenho estático, que é o que o celular vê para sempre.
    function iniciar() {
      if (rodando) return;
      rodando = true;
      anterior = 0;
      raf = requestAnimationFrame(quadro);
    }

    function quadro(agora) {
      raf = requestAnimationFrame(quadro);
      // Aba em segundo plano não precisa de quadro nenhum.
      if (document.hidden) {
        anterior = agora;
        return;
      }
      const delta = anterior ? Math.min(agora - anterior, 64) : 16;
      anterior = agora;

      // Com "reduzir movimento" ligado, a grade não anda sozinha.
      if (!menosMovimento.matches) fase = (fase + delta * 0.00004) % LINHAS;
      suave.x += (alvo.x - suave.x) * 0.04;
      suave.y += (alvo.y - suave.y) * 0.04;
      desenhar();
    }

    function mirar(evento) {
      if (evento.pointerType === 'touch') return;
      ponteiro.x = evento.clientX;
      ponteiro.y = evento.clientY;
      ponteiro.ativo = true;
      alvo.x = Math.min(1, Math.max(0, evento.clientX / Math.max(largura, 1)));
      alvo.y = Math.min(1, Math.max(0, evento.clientY / Math.max(altura, 1)));
      iniciar();
    }

    function sair(evento) {
      // Só desliga o brilho quando o ponteiro realmente sai da janela.
      if (evento && evento.relatedTarget) return;
      ponteiro.ativo = false;
    }

    lerTema();
    dimensionar();
    window.addEventListener('resize', dimensionar);

    if (window.matchMedia('(pointer: fine)').matches) {
      setTimeout(() => {
        if (!rodando) iniciar();
      }, 300);
    }

    const tema = new MutationObserver(() => {
      lerTema();
      desenhar();
    });
    tema.observe(raiz, { attributes: true, attributeFilter: ['data-theme'] });

    // Celular não manda movimento de mouse: sem ele a grade fica no desenho
    // estático e nenhum quadro é pedido. A media query não serve para decidir:
    // no Chrome do Windows, notebook com tela de toque pode responder
    // "(hover: none)" mesmo tendo trackpad, e aí o efeito sumia.
    const eventosMove = 'PointerEvent' in window
      ? ['pointermove', 'pointerenter', 'mousemove', 'mouseenter', 'mouseover']
      : ['mousemove', 'mouseenter', 'mouseover'];
    for (const ev of eventosMove) {
      document.addEventListener(ev, mirar, { capture: true, passive: true });
      window.addEventListener(ev, mirar, { passive: true });
    }
    document.addEventListener('pointerleave', sair, { capture: true });
    document.addEventListener('pointerout', sair, { capture: true });
    document.addEventListener('mouseleave', sair, { capture: true });
    document.addEventListener('mouseout', sair, { capture: true });
    window.addEventListener('blur', sair);

    return () => {
      if (rodando) cancelAnimationFrame(raf);
      window.removeEventListener('resize', dimensionar);
      for (const ev of eventosMove) {
        document.removeEventListener(ev, mirar, { capture: true });
        window.removeEventListener(ev, mirar);
      }
      document.removeEventListener('pointerleave', sair, { capture: true });
      document.removeEventListener('pointerout', sair, { capture: true });
      document.removeEventListener('mouseleave', sair, { capture: true });
      document.removeEventListener('mouseout', sair, { capture: true });
      window.removeEventListener('blur', sair);
      tema.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="site-grid" aria-hidden="true" />;
}
