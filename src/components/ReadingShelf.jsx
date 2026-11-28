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
  return (
    <section className="reading-shelf" aria-labelledby="reading-title">
      <h3 id="reading-title">Leituras técnicas</h3>
      <ul className="reading-grid" tabIndex={0} aria-label="Livros; use a rolagem horizontal para explorar">
        {books.map(({ title, author, href, cover }) => (
          <li key={href}>
            <a className="reading-card" href={href} target="_blank" rel="noopener">
              <img src={cover} alt="" loading="lazy" decoding="async" />
              <div className="reading-book">
                <span className="reading-name">{title}</span>
                <span className="reading-author">{author}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
