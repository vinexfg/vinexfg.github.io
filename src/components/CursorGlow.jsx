import { useEffect, useRef } from 'react';

const TRAIL_LIMIT = 24; // pontos guardados
const TRAIL_AGE = 240; // ms até o rastro sumir
const HEAD_GLOW = 26; // raio do brilho da ponta

export function CursorGlow() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // A media query não serve para decidir se há mouse: no Chrome do Windows,
    // notebook com tela de toque pode responder "(hover: none)" mesmo tendo
    // trackpad. Quem decide é o próprio evento, e o canvas só começa a animar
    // no primeiro movimento de mouse.
    const canvas = canvasRef.current;
    if (!canvas) return;

    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Safari antigo só tem addListener no MediaQueryList; sem isso o efeito
    // inteiro deixava de iniciar.
    const ouvirTema = fn => {
      if (menosMovimento.addEventListener) menosMovimento.addEventListener('change', fn);
      else if (menosMovimento.addListener) menosMovimento.addListener(fn);
    };
    const pararDeOuvirTema = fn => {
      if (menosMovimento.removeEventListener) menosMovimento.removeEventListener('change', fn);
      else if (menosMovimento.removeListener) menosMovimento.removeListener(fn);
    };

    // Alguns navegadores entregam pointermove, outros mousemove, e o alvo pode
    // ser o document em vez do window. Registrar os dois em fase de captura cobre
    // todos os motores (Chrome, Firefox, Safari) e evita que o efeito fique
    // preso quando o evento não borbulha até o window.
    const temPointer = 'PointerEvent' in window;
    const eventosMove = temPointer
      ? ['pointermove', 'pointerenter', 'mousemove', 'mouseenter', 'mouseover']
      : ['mousemove', 'mouseenter', 'mouseover'];
    const eventoToque = temPointer ? 'pointerdown' : 'touchstart';

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const root = document.documentElement;

    let largura = 0;
    let altura = 0;
    let raf = 0;
    let rodando = false;
    let pintado = false;
    let modalAberto = false;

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
      // Só o toque fica de fora: alguns navegadores mandam pointerType vazio.
      if (evento.pointerType === 'touch') {
        saiu(evento);
        return;
      }

      // Com um diálogo modal aberto o canvas fica atrás do top layer do
      // navegador. Nesse caso o cursor do sistema volta a aparecer.
      if (modalAberto) return;

      if (!rodando) {
        rodando = true;
        raf = requestAnimationFrame(quadro);
      }

      // Aplica o cursor invisível já no primeiro movimento, sem esperar o
      // próximo quadro de animação: em alguns motores o rAF demora e o cursor
      // nativo ficava visível até lá.
      root.classList.add('has-glow-cursor');

      const agora = performance.now();
      ponta = { x: evento.clientX, y: evento.clientY };
      pontos.push({ x: evento.clientX, y: evento.clientY, t: agora });
      while (pontos.length > TRAIL_LIMIT) pontos.shift();
    }

    function saiu(evento) {
      // Só limpa de verdade quando o ponteiro sai da janela (relatedTarget
      // null). mouseleave/pointerleave com relatedTarget preenchido dispara ao
      // passar entre elementos e apagava o efeito em vários navegadores.
      if (evento && evento.type !== 'blur') {
        const tipo = evento.type;
        if (tipo === 'pointerleave' || tipo === 'mouseleave' || tipo === 'pointerout' || tipo === 'mouseout') {
          if (evento.relatedTarget) return;
        } else if (evento.pointerType !== 'touch' && tipo !== 'touchstart' && tipo !== 'touchmove' && tipo !== 'touchend') {
          // Evento não reconhecido de saída: não limpa.
          return;
        }
      }
      ponta = null;
      pontos.length = 0;
      root.classList.remove('has-glow-cursor');
      if (pintado) {
        ctx.clearRect(0, 0, largura, altura);
        pintado = false;
      }
    }

    function iniciouToque(evento) {
      if (evento.pointerType === 'touch' || evento.type === 'touchstart' || evento.type === 'touchmove') saiu(evento);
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

      if (modalAberto) {
        if (pintado) {
          ctx.clearRect(0, 0, largura, altura);
          pintado = false;
        }
        return;
      }

      while (pontos.length && agora - pontos[0].t > TRAIL_AGE) pontos.shift();
      // Com "reduzir movimento" ligado no sistema, fica só o ponto guiado pelo
      // mouse: sem rastro animado, mas o efeito continua visível.
      const rastro = menosMovimento.matches ? [] : pontos.filter(p => agora - p.t <= TRAIL_AGE);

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

    function verificarModal() {
      modalAberto = !!document.querySelector('dialog[open]');
      if (!modalAberto) return;
      ponta = null;
      pontos.length = 0;
      root.classList.remove('has-glow-cursor');
      if (pintado) {
        ctx.clearRect(0, 0, largura, altura);
        pintado = false;
      }
    }
    const observadorModal = new MutationObserver(verificarModal);
    observadorModal.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });

    dimensionar();
    window.addEventListener('resize', dimensionar);

    // Fallback para motores em que pointermove/mousemove não disparam no
    // document/window (relatado em alguns navegadores): se houver mouse fino
    // e nenhum movimento foi recebido, inicia o efeito mesmo assim. Em telas
    // de toque (pointer: coarse) não força, mantendo o desenho estático.
    if (window.matchMedia('(pointer: fine)').matches) {
      setTimeout(() => {
        if (!rodando) {
          rodando = true;
          root.classList.add('has-glow-cursor');
          raf = requestAnimationFrame(quadro);
        }
      }, 300);
    }
    // Captura em fase de captura no document para não depender do borbulhamento
    // até o window (que falhava em alguns motores).
    for (const ev of eventosMove) {
      document.addEventListener(ev, mover, { capture: true, passive: true });
      window.addEventListener(ev, mover, { passive: true });
    }
    window.addEventListener(eventoToque, iniciouToque, { passive: true });
    document.addEventListener('pointerleave', saiu, { capture: true });
    document.addEventListener('pointerout', saiu, { capture: true });
    document.addEventListener('mouseleave', saiu, { capture: true });
    document.addEventListener('mouseout', saiu, { capture: true });
    window.addEventListener('blur', saiu);
    ouvirTema(saiu);

    return () => {
      if (rodando) cancelAnimationFrame(raf);
      observadorModal.disconnect();
      window.removeEventListener('resize', dimensionar);
      for (const ev of eventosMove) {
        document.removeEventListener(ev, mover, { capture: true });
        window.removeEventListener(ev, mover);
      }
      window.removeEventListener(eventoToque, iniciouToque);
      document.removeEventListener('pointerleave', saiu, { capture: true });
      document.removeEventListener('pointerout', saiu, { capture: true });
      document.removeEventListener('mouseleave', saiu, { capture: true });
      document.removeEventListener('mouseout', saiu, { capture: true });
      window.removeEventListener('blur', saiu);
      pararDeOuvirTema(saiu);
      saiu();
    };
  }, []);

  return <canvas ref={canvasRef} className="glow-cursor" aria-hidden="true" />;
}
