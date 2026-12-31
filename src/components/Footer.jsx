import { useEffect, useState } from 'react';

export function Footer() {
  // Data real da build publicada: vem do Last-Modified do index.html servido.
  const [atualizado, setAtualizado] = useState('');

  useEffect(() => {
    const data = new Date(document.lastModified);
    if (Number.isNaN(data.getTime())) return;
    setAtualizado(
      new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }).format(data)
    );
  }, []);

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <a className="nav-logo" href="#hero"><span className="nav-mark" aria-hidden="true">VA</span>Vinicius Almeida</a>
          <p>Desenvolvedor Full Stack com foco em Node.js, PostgreSQL e React.</p>
        </div>
        <ul className="footer-links">
          <li><a href="https://github.com/vinexfg" target="_blank" rel="noopener">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/vinicius-almeida-63bb42213/" target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a href="mailto:viniciusalmeida20v@gmail.com">E-mail</a></li>
          <li><a href="/curriculo/">Currículo</a></li>
          <li><a href="/curriculo/curriculo-vinicius-almeida.pdf" download>Currículo em PDF</a></li>
        </ul>
        <div className="footer-end">
          <p>© 2026 · vinexfg · Feito com React e Vite{atualizado && <> · atualizado em {atualizado}</>}</p>
          <a className="footer-top" href="#hero">Voltar ao topo ↑</a>
        </div>
      </div>
    </footer>
  );
}
