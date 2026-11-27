import { useRef } from 'react';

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
  const shelf = useRef(null);

  function scrollShelf(direction) {
    const list = shelf.current;
    const distance = list.children[1].offsetLeft - list.children[0].offsetLeft;
    list.scrollBy({ left: direction * distance });
  }

  return (
    <div className="reading-shelf">
      <div className="reading-header">
        <h3 id="reading-title">Leituras técnicas</h3>
        <div className="reading-controls">
          <button type="button" className="btn btn-outline" aria-label="Livro anterior" aria-controls="reading-books" onClick={() => scrollShelf(-1)}>‹</button>
          <button type="button" className="btn btn-outline" aria-label="Próximo livro" aria-controls="reading-books" onClick={() => scrollShelf(1)}>›</button>
        </div>
      </div>
      <ul id="reading-books" className="reading-books" ref={shelf} aria-labelledby="reading-title">
        {books.map(book => (
          <li key={book.href}>
            <a className="reading-book" href={book.href} target="_blank" rel="noopener">
              <div className="reading-cover"><img src={book.cover} alt="" loading="lazy" /></div>
              <strong>{book.title}</strong>
              <span>{book.author}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
