import { useRef, useState } from 'react';

const books = [
  {
    title: 'Arquitetura Limpa',
    author: 'Robert C. Martin',
    href: 'https://altabooks.com.br/produto/arquitetura-limpa/',
    cover: '/assets/livros/arquitetura-limpa.webp',
  },
  {
    title: 'Refatoração de CSS',
    author: 'Steve Lindstrom',
    href: 'https://novatec.com.br/livros/refatoracao-de-css/',
    cover: '/assets/livros/refatoracao-css.webp',
  },
  {
    title: 'Aprendendo SQL',
    author: 'Alan Beaulieu',
    href: 'https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/',
    cover: '/assets/livros/aprendendo-sql.webp',
  },
  {
    title: 'Aprendendo Domain-Driven Design',
    author: 'Vlad Khononov',
    href: 'https://www.oreilly.com/library/view/aprende-a-utilizar/9798341641600/',
    cover: '/assets/livros/domain-driven-design.webp',
  },
  {
    title: 'Fundamentos da Arquitetura de Software',
    author: 'Mark Richards e Neal Ford',
    href: 'https://www.oreilly.com/library/view/fundamentals-of-software-architecture/9781492043447/',
    cover: '/assets/livros/fundamentos-arquitetura.webp',
  },
  {
    title: 'Observability Engineering',
    author: 'Charity Majors, Liz Fong-Jones e George Miranda',
    href: 'https://www.oreilly.com/library/view/observability-engineering/9781492076438/',
    cover: '/assets/livros/observability-engineering.webp',
  },
];

export function ReadingShelf() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef(null);
  const activeBook = books[activeIndex];

  function move(direction) {
    setActiveIndex(index => (index + direction + books.length) % books.length);
  }

  function handleKey(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }

  function finishSwipe(event) {
    if (!touchStart.current) return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - touchStart.current.clientX;
    const dy = clientY - touchStart.current.clientY;
    touchStart.current = null;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }

  return (
    <section className="reading-shelf" aria-labelledby="reading-title" onKeyDown={handleKey}>
      <h3 id="reading-title">Leituras técnicas</h3>
      <div
        className="reading-carousel"
        id="reading-books"
        onTouchStart={event => { touchStart.current = event.touches[0]; }}
        onTouchEnd={finishSwipe}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        {books.map((book, index) => {
          const half = Math.floor(books.length / 2);
          const offset = (index - activeIndex + books.length + half) % books.length - half;
          return (
            <div className="reading-card" data-offset={offset} key={book.href} aria-hidden="true">
              <div className="reading-backdrop" style={{ backgroundImage: `url("${book.cover}")` }} />
              <img src={book.cover} alt="" draggable={false} />
            </div>
          );
        })}
        <a className="reading-active-cover" href={activeBook.href} aria-label={`Abrir ${activeBook.title}`} tabIndex={-1} target="_blank" rel="noopener" />
      </div>
      <div className="reading-footer">
        <div className="reading-book" aria-live="polite">
          <a href={activeBook.href} target="_blank" rel="noopener">{activeBook.title}</a>
          <span>{activeBook.author}</span>
        </div>
        <div className="reading-controls">
          <button type="button" className="btn btn-outline" aria-label="Livro anterior" aria-controls="reading-books" onClick={() => move(-1)}>‹</button>
          <button type="button" className="btn btn-outline" aria-label="Próximo livro" aria-controls="reading-books" onClick={() => move(1)}>›</button>
        </div>
      </div>
    </section>
  );
}
