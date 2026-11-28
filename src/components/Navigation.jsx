import { useEffect, useRef, useState } from 'react';
import { sections } from '../navigation';

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const menuButton = useRef(null);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : '';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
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
          <button className="theme-btn" type="button" aria-label="Modo escuro" aria-pressed={dark} onClick={() => setDark(current => !current)}>{dark ? '☀️' : '🌙'}</button>
        </div>
      </div>
    </nav>
  );
}
