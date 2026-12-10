import { useEffect, useRef } from 'react';

// Três camadas de pontos em profundidades diferentes. A camada de trás tem
// pontos pequenos, fracos e lentos; a da frente tem pontos maiores, mais fortes
// e rápidos. O deslocamento com o mouse em cada camada cria o paralaxe, e não
// há linha nenhuma atrás do texto.
const CAMADAS = [
  { quantidade: 80, raio: 0.55, alfa: 0.35, deriva: 0.000004, paralaxe: 8 },
  { quantidade: 46, raio: 1.05, alfa: 0.55, deriva: 0.000009, paralaxe: 20 },
  { quantidade: 20, raio: 1.9, alfa: 0.8, deriva: 0.000016, paralaxe: 38 },
];
const SEMENTE = 20250213;

// Sorteio com semente: os pontos ficam sempre no mesmo lugar ao recarregar.
function sorteador(semente) {
  let atual = semente;
  return () => {
    atual = (atual * 1664525 + 1013904223) % 4294967296;
    return atual / 4294967296;
  };
}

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
    let rodando = false;
    let anterior = 0;
    let tinta = '24,64,140';
    let forca = 0.11;

    const sortear = sorteador(SEMENTE);
    const camadas = CAMADAS.map(camada => ({
      ...camada,
      pontos: Array.from({ length: camada.quantidade }, () => ({
        x: sortear(),
        y: sortear(),
        brilho: 0.55 + sortear() * 0.45,
      })),
    }));

    const alvo = { x: 0, y: 0 };
    const suave = { x: 0, y: 0 };
    const ponteiro = { x: 0, y: 0, ativo: false };

    function lerTema() {
      const estilo = getComputedStyle(raiz);
      tinta = estilo.getPropertyValue('--grid-rgb').trim() || '24,64,140';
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

    // Luz suave em volta do cursor. Sem linha, só um clarão que acompanha.
    function luzDoCursor() {
      if (!ponteiro.ativo) return;
      const luz = ctx.createRadialGradient(ponteiro.x, ponteiro.y, 0, ponteiro.x, ponteiro.y, 220);
      luz.addColorStop(0, `rgba(${tinta}, ${forca * 0.5})`);
      luz.addColorStop(0.5, `rgba(${tinta}, ${forca * 0.16})`);
      luz.addColorStop(1, `rgba(${tinta}, 0)`);
      ctx.fillStyle = luz;
      ctx.beginPath();
      ctx.arc(ponteiro.x, ponteiro.y, 220, 0, Math.PI * 2);
      ctx.fill();
    }

    function desenhar() {
      if (!largura || !altura) return;
      ctx.clearRect(0, 0, largura, altura);
      luzDoCursor();

      const base = Math.min(1, forca * 3.2);
      ctx.fillStyle = `rgb(${tinta})`;

      for (const camada of camadas) {
        // Paralaxe: a camada da frente anda mais que a de trás.
        const desvioX = suave.x * camada.paralaxe;
        const desvioY = suave.y * camada.paralaxe;

        for (const ponto of camada.pontos) {
          const x = (ponto.x * largura + desvioX + largura) % largura;
          const y = (ponto.y * altura + desvioY + altura) % altura;
          const raio = camada.raio;
          ctx.globalAlpha = base * camada.alfa * ponto.brilho;

          if (raio < 1.3) {
            ctx.fillRect(x, y, raio * 2, raio * 2);
            continue;
          }

          // Halo fraco embaixo do ponto: dá a sensação de luz, não de bolinha.
          ctx.globalAlpha = base * camada.alfa * ponto.brilho * 0.22;
          ctx.beginPath();
          ctx.arc(x, y, raio * 2.8, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = base * camada.alfa * ponto.brilho;
          ctx.beginPath();
          ctx.arc(x, y, raio, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    }

    // A animação começa no primeiro movimento de mouse. Antes disso fica o
    // desenho estático, que é o que o celular vê para sempre.
    function iniciar() {
      if (rodando) return;
      rodando = true;
      anterior = 0;
      raf = requestAnimationFrame(quadro);
    }

    function quadro(agora) {
      raf = requestAnimationFrame(quadro);
      if (document.hidden) {
        anterior = agora;
        return;
      }
      const delta = anterior ? Math.min(agora - anterior, 64) : 16;
      anterior = agora;

      // Com "reduzir movimento" ligado, os pontos ficam parados.
      if (!menosMovimento.matches) {
        for (let i = 0; i < camadas.length; i++) {
          const passo = camadas[i].deriva * delta + camadas[i].deriva * camadas[i].paralaxe * 0.06;
          for (const ponto of camadas[i].pontos) {
            ponto.x += passo;
            ponto.y -= passo * 0.55;
            if (ponto.x > 1) ponto.x -= 1;
            if (ponto.y < 0) ponto.y += 1;
          }
        }
      }

      suave.x += (alvo.x - suave.x) * 0.045;
      suave.y += (alvo.y - suave.y) * 0.045;
      desenhar();
    }

    function mirar(evento) {
      if (evento.pointerType === 'touch') return;
      ponteiro.x = evento.clientX;
      ponteiro.y = evento.clientY;
      ponteiro.ativo = true;
      alvo.x = (evento.clientX / Math.max(largura, 1) - 0.5) * -2;
      alvo.y = (evento.clientY / Math.max(altura, 1) - 0.5) * -2;
      iniciar();
    }

    function sair(evento) {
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

    // Celular não manda movimento de mouse: sem ele os pontos ficam parados e
    // nenhum quadro é pedido. A media query não serve para decidir: notebook com
    // tela de toque no Windows pode responder "(hover: none)" mesmo tendo mouse.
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
