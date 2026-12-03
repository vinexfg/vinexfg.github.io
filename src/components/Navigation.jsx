import { useEffect, useRef, useState } from 'react';
import { sections } from '../navigation';

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  // Sem escolha salva, segue o tema do sistema na primeira visita.
  const [dark, setDark] = useState(() => {
    const salvo = localStorage.getItem('theme');
    if (salvo) return salvo === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });
  const escolhaManual = useRef(false);
  const menuButton = useRef(null);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : '';
    if (escolhaManual.current) localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    const ids = sections.map(({ href }) => href.replace('#', ''));

    function updateActive() {
      const offset = window.scrollY + 120;
      let current = '';

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= offset) current = id;
      }

      setActiveId(current);
    }

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  // Linha fina na base da navegação mostrando quanto da página já foi lida.
  const progresso = useRef(null);

  useEffect(() => {
    let raf = 0;

    function atualizar() {
      raf = 0;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const parte = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      if (progresso.current) progresso.current.style.transform = `scaleX(${parte})`;
    }

    function agendar() {
      if (!raf) raf = requestAnimationFrame(atualizar);
    }

    atualizar();
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', agendar);
      window.removeEventListener('resize', agendar);
    };
  }, []);

  function handleKey(event) {
    if (event.key !== 'Escape' || !menuOpen) return;
    setMenuOpen(false);
    menuButton.current.focus();
  }

  return (
    <nav aria-label="Navegação principal" onKeyDown={handleKey}>
      <div className="nav-inner">
        <a className="nav-logo" href="#hero">vinexfg</a>
        <ul className="nav-links" id="navLinks" data-open={menuOpen ? '' : undefined}>
          {sections.map(({href, label}) => (
            <li key={href}>
              <a
                href={href}
                aria-current={activeId === href.replace('#', '') ? 'true' : undefined}
                onClick={() => setMenuOpen(false)}
              >{label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="menu-btn" ref={menuButton} type="button" aria-expanded={menuOpen} aria-controls="navLinks" onClick={() => setMenuOpen(open => !open)}>Menu</button>
          <button className="theme-btn" type="button" aria-label="Modo escuro" aria-pressed={dark} onClick={() => {
            escolhaManual.current = true;
            setDark(current => !current);
          }}>{dark ? '☀️' : '🌙'}</button>
        </div>
      </div>
      <span className="nav-progress" ref={progresso} aria-hidden="true" />
    </nav>
  );
}
