import { useEffect, useRef } from 'react';

const LINHAS = 20; // fileiras do chão, do horizonte até perto de quem olha
const RAIOS = 9; // raios de cada lado do ponto de fuga
const PASSO_CHAO = 120; // px entre dois raios na base da tela
const RAIO_LUZ = 260; // alcance do brilho ao redor do cursor
const RAIO_ONDA = 620; // alcance da onda do clique
const DURACAO_ONDA = 1000; // ms até a onda sumir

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
    let empurrao = 0; // avanço extra do chão enquanto a página rola
    let tinta = '24,64,140';
    let forca = 0.11;

    const alvo = { x: 0.5, y: 0.5 };
    const suave = { x: 0.5, y: 0.5 };
    const ponteiro = { x: 0, y: 0, ativo: false };
    const onda = { x: 0, y: 0, inicio: -1 };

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

    // Névoa larga no ponto de fuga: dá a sensação de horizonte distante em vez
    // de a grade simplesmente começar.
    function nevoa(centroX, horizonte) {
      ctx.save();
      ctx.translate(centroX, horizonte);
      ctx.scale(1, 0.42);
      const brilho = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(largura * 0.52, 1));
      brilho.addColorStop(0, `rgba(${tinta}, ${forca * 0.75})`);
      brilho.addColorStop(0.45, `rgba(${tinta}, ${forca * 0.3})`);
      brilho.addColorStop(1, `rgba(${tinta}, 0)`);
      ctx.fillStyle = brilho;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(largura * 0.52, 1), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Luz do cursor caindo no chão, como uma lanterna.
    function luzDoChao() {
      if (!ponteiro.ativo) return;
      ctx.save();
      ctx.translate(ponteiro.x, ponteiro.y);
      ctx.scale(1, 0.62);
      const luz = ctx.createRadialGradient(0, 0, 0, 0, 0, RAIO_LUZ * 1.6);
      luz.addColorStop(0, `rgba(${tinta}, ${forca * 0.85})`);
      luz.addColorStop(0.55, `rgba(${tinta}, ${forca * 0.3})`);
      luz.addColorStop(1, `rgba(${tinta}, 0)`);
      ctx.fillStyle = luz;
      ctx.beginPath();
      ctx.arc(0, 0, RAIO_LUZ * 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function desenhar() {
      if (!largura || !altura) return;
      ctx.clearRect(0, 0, largura, altura);

      const horizonte = altura * (0.1 + (suave.y - 0.5) * 0.05);
      const chao = altura * 1.06;
      const span = Math.max(chao - horizonte, 1);
      const centroX = largura * (0.5 + (suave.x - 0.5) * 0.1);

      nevoa(centroX, horizonte);
      luzDoChao();

      // Fio de luz no horizonte: marca a distância e some nas pontas.
      const fio = ctx.createLinearGradient(0, 0, largura, 0);
      fio.addColorStop(0, `rgba(${tinta}, 0)`);
      fio.addColorStop(0.5, `rgba(${tinta}, ${forca * 1.6})`);
      fio.addColorStop(1, `rgba(${tinta}, 0)`);
      ctx.fillStyle = fio;
      ctx.fillRect(0, horizonte - 0.5, largura, 1.5);

      // Onda do clique: um anel que corre pelo chão.
      const agora = performance.now();
      const idade = onda.inicio < 0 ? -1 : agora - onda.inicio;
      const ondaAtiva = idade >= 0 && idade <= DURACAO_ONDA && !menosMovimento.matches;
      const raioOnda = ondaAtiva ? (idade / DURACAO_ONDA) * RAIO_ONDA : 0;
      const forcaOnda = ondaAtiva ? 1 - idade / DURACAO_ONDA : 0;

      // Raios: linhas retas saindo do ponto de fuga. É o que dá a perspectiva.
      const raios = ctx.createLinearGradient(0, horizonte, 0, chao);
      raios.addColorStop(0, `rgba(${tinta}, 0)`);
      raios.addColorStop(0.35, `rgba(${tinta}, ${forca * 0.4})`);
      raios.addColorStop(1, `rgba(${tinta}, ${forca * 0.95})`);
      ctx.strokeStyle = raios;
      ctx.lineWidth = 1;
      for (let raio = -RAIOS; raio <= RAIOS; raio++) {
        ctx.beginPath();
        ctx.moveTo(centroX, horizonte);
        ctx.lineTo(centroX + raio * PASSO_CHAO, chao);
        ctx.stroke();
      }

      // Fileiras do chão. Os pontos ficam na cruzamento da fileira com o raio:
      // x cresce igual a (y - horizonte), então todos caem na linha do raio.
      const fileiras = ctx.createLinearGradient(0, 0, largura, 0);
      fileiras.addColorStop(0, `rgba(${tinta}, 0)`);
      fileiras.addColorStop(0.12, `rgba(${tinta}, 1)`);
      fileiras.addColorStop(0.88, `rgba(${tinta}, 1)`);
      fileiras.addColorStop(1, `rgba(${tinta}, 0)`);
      ctx.strokeStyle = fileiras;
      ctx.fillStyle = `rgb(${tinta})`;

      for (let linha = 0; linha < LINHAS; linha++) {
        const p = ((((linha + fase) % LINHAS) + LINHAS) % LINHAS) / LINHAS;
        if (p <= 0) continue;
        const fundo = p * p; // comprime as fileiras perto do horizonte
        const y = horizonte + span * fundo;
        if (y > altura + 8) continue;
        const espaco = PASSO_CHAO * fundo;

        // Linhas bem mais fracas que os pontos: o chão aparece sem sujar o texto.
        ctx.globalAlpha = Math.min(1, forca * (0.2 + 1.1 * p));
        ctx.lineWidth = 0.5 + p * 0.7;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(largura, y);
        ctx.stroke();

        // Perto do horizonte os pontos ficam juntos demais: aí a fileira sozinha
        // já desenha a grade, e os pontos só entram quando têm espaço.
        if (espaco < 14) continue;

        const colunas = Math.min(140, Math.ceil(largura / espaco) + 1);

        for (let coluna = -colunas; coluna <= colunas; coluna++) {
          const x = centroX + coluna * espaco;
          if (x < -2 || x > largura + 2) continue;

          let brilho = 0;
          if (ponteiro.ativo) {
            const dx = x - ponteiro.x;
            const dy = y - ponteiro.y;
            const distancia = Math.sqrt(dx * dx + dy * dy);
            if (distancia < RAIO_LUZ) {
              const perto = 1 - distancia / RAIO_LUZ;
              brilho = perto * perto * 0.55;
            }
          }

          if (ondaAtiva) {
            const dx = x - onda.x;
            const dy = (y - onda.y) * 1.9; // o chão é achatado na tela
            const distancia = Math.sqrt(dx * dx + dy * dy);
            const perto = 1 - Math.abs(distancia - raioOnda) / 90;
            if (perto > 0) brilho += perto * perto * forcaOnda;
          }

          const raio = 0.6 + 1.7 * p + brilho * 2.6;
          ctx.globalAlpha = Math.min(1, forca * (0.6 + 3.6 * p) + brilho);
          if (raio < 1.3) {
            ctx.fillRect(x, y, raio * 2, raio * 2);
          } else {
            ctx.beginPath();
            ctx.arc(x, y, raio, 0, Math.PI * 2);
            ctx.fill();
          }

          // Faísca nos pontos mais acesos, perto do cursor e na onda.
          if (brilho > 0.24) {
            ctx.globalAlpha = Math.min(0.55, (brilho - 0.24) * 0.9);
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(x, y, raio * 0.55, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = `rgb(${tinta})`;
          }
        }
      }

      // Anel da onda: elipse porque o chão está deitado na tela.
      if (ondaAtiva && forcaOnda > 0.02) {
        ctx.save();
        ctx.translate(onda.x, onda.y);
        ctx.scale(1, 0.42);
        ctx.strokeStyle = `rgba(${tinta}, ${forcaOnda * 0.55})`;
        ctx.lineWidth = 2.5 * forcaOnda + 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, raioOnda, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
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
      if (!menosMovimento.matches) {
        fase = (fase + delta * 0.00004 + empurrao) % LINHAS;
        empurrao *= 0.9;
        if (empurrao < 0.00002) empurrao = 0;
      }
      suave.x += (alvo.x - suave.x) * 0.04;
      suave.y += (alvo.y - suave.y) * 0.04;
      desenhar();

      if (onda.inicio >= 0 && agora - onda.inicio > DURACAO_ONDA) onda.inicio = -1;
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

    // Onda a cada clique: o chão reage e o ponto de fuga dá um pulinho.
    function tocar(evento) {
      if (evento.pointerType === 'touch' || menosMovimento.matches) return;
      onda.x = evento.clientX;
      onda.y = evento.clientY;
      onda.inicio = performance.now();
      iniciar();
    }

    // Rolar a página empurra o chão para frente, como se a câmera andasse.
    let ultimoScroll = window.scrollY;
    function rolar() {
      if (menosMovimento.matches) return;
      const deslocamento = Math.abs(window.scrollY - ultimoScroll);
      ultimoScroll = window.scrollY;
      empurrao = Math.min(0.16, empurrao + deslocamento * 0.0016);
      iniciar();
    }

    lerTema();
    dimensionar();
    window.addEventListener('resize', dimensionar);
    window.addEventListener('scroll', rolar, { passive: true });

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
    window.addEventListener('pointerdown', tocar, { passive: true });
    document.addEventListener('pointerleave', sair, { capture: true });
    document.addEventListener('pointerout', sair, { capture: true });
    document.addEventListener('mouseleave', sair, { capture: true });
    document.addEventListener('mouseout', sair, { capture: true });
    window.addEventListener('blur', sair);

    return () => {
      if (rodando) cancelAnimationFrame(raf);
      window.removeEventListener('resize', dimensionar);
      window.removeEventListener('scroll', rolar);
      for (const ev of eventosMove) {
        document.removeEventListener(ev, mirar, { capture: true });
        window.removeEventListener(ev, mirar);
      }
      window.removeEventListener('pointerdown', tocar);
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
