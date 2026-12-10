import { useEffect, useRef } from 'react';

const LINHAS = 18;
const ESPACO_HORIZONTE = 22; // px entre pontos no horizonte
const ESPACO_ATE_PERTO = 150; // px entre pontos perto de quem olha
const RAIO_LUZ = 260; // alcance do brilho ao redor do cursor
const RAIO_ONDA = 560; // alcance da onda do clique
const DURACAO_ONDA = 1100; // ms até a onda sumir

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

    function desenhar() {
      if (!largura || !altura) return;
      ctx.clearRect(0, 0, largura, altura);

      const horizonte = altura * (0.1 + (suave.y - 0.5) * 0.05);
      const chao = altura * 1.04;
      const span = Math.max(chao - horizonte, 1);
      const centroX = largura * (0.5 + (suave.x - 0.5) * 0.1);
      const colunasMax = Math.ceil(largura / ESPACO_HORIZONTE) + 2;

      nevoa(centroX, horizonte);

      // Fio de luz no horizonte: marca a distância e some nas pontas.
      const fio = ctx.createLinearGradient(0, 0, largura, 0);
      fio.addColorStop(0, `rgba(${tinta}, 0)`);
      fio.addColorStop(0.5, `rgba(${tinta}, ${forca * 1.6})`);
      fio.addColorStop(1, `rgba(${tinta}, 0)`);
      ctx.fillStyle = fio;
      ctx.fillRect(0, horizonte - 0.5, largura, 1.5);

      // Onda do clique: um anel que corre pelo chão e acende os pontos.
      const agora = performance.now();
      const idade = onda.inicio < 0 ? -1 : agora - onda.inicio;
      const ondaAtiva = idade >= 0 && idade <= DURACAO_ONDA && !menosMovimento.matches;
      const raioOnda = ondaAtiva ? (idade / DURACAO_ONDA) * RAIO_ONDA : 0;
      const forcaOnda = ondaAtiva ? 1 - idade / DURACAO_ONDA : 0;

      ctx.fillStyle = `rgb(${tinta})`;
      ctx.lineCap = 'round';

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

        let anteriorX = 0;
        let anteriorBrilho = 0;

        for (let coluna = 0; coluna < colunas; coluna++) {
          const x = inicio + coluna * espaco;
          if (x < -8 || x > largura + 8) {
            anteriorBrilho = 0;
            continue;
          }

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

          if (ondaAtiva) {
            const dx = x - onda.x;
            const dy = y - onda.y;
            const distancia = Math.sqrt(dx * dx + dy * dy);
            const perto = 1 - Math.abs(distancia - raioOnda) / 90;
            if (perto > 0) brilho += perto * perto * forcaOnda;
          }

          // Linhas só perto da luz: mostra a malha sem virar teia no site todo.
          if (brilho > 0.06 && anteriorBrilho > 0.06) {
            const linhaForca = Math.min(brilho, anteriorBrilho);
            ctx.globalAlpha = linhaForca * 0.5;
            ctx.strokeStyle = `rgb(${tinta})`;
            ctx.lineWidth = 0.6 + profundidade * 0.7;
            ctx.beginPath();
            ctx.moveTo(anteriorX, y);
            ctx.lineTo(x, y);
            ctx.stroke();
          }

          const raio = raioBase + brilho * 2.6;
          ctx.globalAlpha = Math.min(1, base + brilho);
          if (raio < 1.2) {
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

          anteriorX = x;
          anteriorBrilho = brilho;
        }
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgb(${tinta})`;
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
