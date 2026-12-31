import { useCallback, useRef, useState } from 'react';

const books = [
  {
    title: 'Arquitetura Limpa',
    author: 'Robert C. Martin',
    href: 'https://altabooks.com.br/produto/arquitetura-limpa/',
    cover: '/assets/livros/arquitetura-limpa.webp',
    takeaway: 'Regra de negócio não pode depender de framework, banco ou tela: as dependências apontam para dentro, e cada camada fica testável sozinha.',
  },
  {
    title: 'Refatoração de CSS',
    author: 'Steve Lindstrom',
    href: 'https://novatec.com.br/livros/refatoracao-de-css/',
    cover: '/assets/livros/refatoracao-css.webp',
    takeaway: 'CSS previsível vem de nomes que descrevem o papel do bloco e de seletores curtos — cada !important é sintoma de especificidade fora de controle.',
  },
  {
    title: 'Aprendendo SQL',
    author: 'Alan Beaulieu',
    href: 'https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/',
    cover: '/assets/livros/aprendendo-sql.webp',
    takeaway: 'Pensar em conjuntos em vez de laços: o que eu resolvia com várias consultas cabe em um JOIN com GROUP BY.',
  },
  {
    title: 'Aprendendo Domain-Driven Design',
    author: 'Vlad Khononov',
    href: 'https://www.oreilly.com/library/view/aprende-a-utilizar/9798341641600/',
    cover: '/assets/livros/domain-driven-design.webp',
    takeaway: 'Separar o problema da solução: modelar o domínio com a linguagem de quem usa o sistema antes de escolher a arquitetura.',
  },
  {
    title: 'Fundamentos da Arquitetura de Software',
    author: 'Mark Richards e Neal Ford',
    href: 'https://www.oreilly.com/library/view/fundamentals-of-software-architecture/9781492043447/',
    cover: '/assets/livros/fundamentos-arquitetura.webp',
    takeaway: 'Não existe arquitetura certa, só trade-offs: cada decisão troca uma qualidade por outra, e o contexto é quem decide.',
  },
  {
    title: 'Observability Engineering',
    author: 'Charity Majors, Liz Fong-Jones e George Miranda',
    href: 'https://www.oreilly.com/library/view/observability-engineering/9781492076438/',
    cover: '/assets/livros/observability-engineering.webp',
    takeaway: 'Métrica avisa que algo quebrou; só o evento com contexto diz por quê. Por isso log estruturado e tracing valem mais que mais dashboards.',
  },
];

// Livros em andamento. `progress` aceita 0 a 100; use null enquanto não
// quiser mostrar a porcentagem (a barra fica em estado "em andamento").
const currentReads = [
  {
    title: 'Observability Engineering',
    author: 'Charity Majors, Liz Fong-Jones e George Miranda',
    href: 'https://www.oreilly.com/library/view/observability-engineering/9781492076438/',
    cover: '/assets/livros/observability-engineering.webp',
    progress: null,
  },
  {
    title: 'Fundamentos da Arquitetura de Software',
    author: 'Mark Richards e Neal Ford',
    href: 'https://www.oreilly.com/library/view/fundamentals-of-software-architecture/9781492043447/',
    cover: '/assets/livros/fundamentos-arquitetura.webp',
    progress: null,
  },
];

// Tamanho real de cada capa, para o navegador reservar o espaço antes de carregar.
const COVER_SIZE = {
  'arquitetura-limpa.webp': [180, 254],
  'refatoracao-css.webp': [292, 419],
};
const COVER_SIZE_PADRAO = [250, 328];

function coverSize(caminho) {
  return COVER_SIZE[caminho.split('/').pop()] || COVER_SIZE_PADRAO;
}

const SPACING = 56; // distância lateral entre capas, em % da largura do card
const ROTATION = 34; // inclinação das capas laterais, em graus
const PERSPECTIVE = 1400; // px: profundidade do carrossel

function relativeOffset(index, active, total) {
  let offset = index - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

function slideStyle(offset) {
  const abs = Math.abs(offset);
  const depth = Math.min(abs, 2);
  const hidden = abs > 2;

  return {
    // A perspectiva vai no próprio transform de cada capa, e não só no
    // contêiner. Assim a profundidade continua valendo em notebook cuja placa
    // de vídeo achata o contexto 3D do elemento pai, onde as capas antes
    // apareciam chapadas, sem inclinação nem profundidade.
    transform: [
      'translate(-50%, -50%)',
      `perspective(${PERSPECTIVE}px)`,
      `translateX(${offset * SPACING}%)`,
      `translateZ(${offset === 0 ? 60 : -depth * 160}px)`,
      `rotateY(${offset === 0 ? 0 : (offset < 0 ? 1 : -1) * ROTATION}deg)`,
      `scale(${offset === 0 ? 1.04 : 1 - depth * 0.06})`,
    ].join(' '),
    opacity: hidden ? 0 : 1 - depth * 0.12,
    zIndex: 20 - abs,
    pointerEvents: hidden ? 'none' : undefined,
  };
}

export function ReadingShelf() {
  const [active, setActive] = useState(0);
  const total = books.length;
  const dragStart = useRef(null);

  const go = useCallback((step) => {
    setActive(current => (current + step + total) % total);
  }, [total]);

  function handlePointerDown(event) {
    dragStart.current = event.clientX;
  }

  function handlePointerUp(event) {
    if (dragStart.current === null) return;
    const delta = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
  }

  return (
    <section className="reading-shelf" aria-labelledby="reading-title">
      <div className="reading-now">
        <div className="reading-head">
          <h3 id="reading-now-title">Lendo agora</h3>
          <p className="reading-count">
            <strong>{currentReads.length}</strong> em andamento
          </p>
        </div>
        <ul className="reading-now-list" aria-labelledby="reading-now-title">
          {currentReads.map(book => {
            const pct = book.progress;
            const [capaLargura, capaAltura] = coverSize(book.cover);
            return (
              <li key={book.href}>
                <a className="reading-now-card" href={book.href} target="_blank" rel="noopener">
                  <div className="reading-now-cover">
                    <img src={book.cover} alt="" width={capaLargura} height={capaAltura} loading="lazy" decoding="async" />
                  </div>
                  <div className="reading-now-body">
                    <span className="reading-name">{book.title}</span>
                    <span className="reading-author">{book.author}</span>
                    <div className="reading-progress">
                      <div
                        className={pct === null ? 'reading-progress-track is-open' : 'reading-progress-track'}
                        role="progressbar"
                        aria-label={`Progresso de ${book.title}`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={pct === null ? undefined : pct}
                      >
                        <span style={pct === null ? undefined : { width: `${pct}%` }} />
                      </div>
                      <span className="reading-progress-label">
                        {pct === null ? 'em andamento' : `${pct}% lido`}
                      </span>
                    </div>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="reading-head">
        <h3 id="reading-title">Leituras técnicas</h3>
        <p className="reading-count">
          <strong>{total}</strong> livros técnicos lidos
        </p>
      </div>

      <div
        className="reading-stage"
        role="group"
        aria-roledescription="carrossel"
        aria-label={`Leituras técnicas, livro ${active + 1} de ${total}: ${books[active].title}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { dragStart.current = null; }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            go(-1);
          }
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            go(1);
          }
        }}
      >
        {books.map((book, index) => {
          const offset = relativeOffset(index, active, total);
          const isActive = offset === 0;
          const [capaLargura, capaAltura] = coverSize(book.cover);

          return (
            <a
              key={book.href}
              className="reading-slide"
              href={book.href}
              target="_blank"
              rel="noopener"
              style={slideStyle(offset)}
              data-active={isActive || undefined}
              aria-current={isActive || undefined}
              aria-hidden={Math.abs(offset) > 2 || undefined}
              tabIndex={isActive ? 0 : -1}
              onClick={event => {
                if (isActive) return;
                event.preventDefault();
                setActive(index);
              }}
            >
              <div className="reading-cover">
                <img src={book.cover} alt="" width={capaLargura} height={capaAltura} loading="lazy" decoding="async" />
              </div>
              <div className="reading-book">
                <span className="reading-name">{book.title}</span>
                <span className="reading-author">{book.author}</span>
              </div>
            </a>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">Livro selecionado: {books[active].title}. {books[active].takeaway}</p>

      <p className="reading-takeaway" key={active}>
        <span className="reading-takeaway-label">O que ficou</span>
        {books[active].takeaway}
      </p>

      <div className="reading-controls">
        <button className="reading-arrow" type="button" aria-label="Livro anterior" onClick={() => go(-1)}>←</button>
        <ul className="reading-dots">
          {books.map((book, index) => (
            <li key={book.href}>
              <button
                type="button"
                aria-label={`Ver ${book.title}`}
                aria-current={index === active || undefined}
                onClick={() => setActive(index)}
              />
            </li>
          ))}
        </ul>
        <button className="reading-arrow" type="button" aria-label="Próximo livro" onClick={() => go(1)}>→</button>
      </div>
    </section>
  );
}
