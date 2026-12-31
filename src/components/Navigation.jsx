import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { sections } from '../navigation';
import { liquidSwitch } from '../themeTransition';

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
  const navRef = useRef(null);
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

    // Um cálculo por quadro, no máximo: a rolagem no celular não lê o
    // layout várias vezes por evento.
    let raf = 0;
    function agendar() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        updateActive();
      });
    }

    updateActive();
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', agendar);
      window.removeEventListener('resize', agendar);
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

  // O menu do celular fecha ao tocar fora dele.
  useEffect(() => {
    if (!menuOpen) return;
    function aoTocarFora(event) {
      if (navRef.current && !navRef.current.contains(event.target)) setMenuOpen(false);
    }
    document.addEventListener('pointerdown', aoTocarFora);
    return () => document.removeEventListener('pointerdown', aoTocarFora);
  }, [menuOpen]);

  return (
    <nav ref={navRef} aria-label="Navegação principal" onKeyDown={handleKey}>
      <div className="nav-inner">
        <a className="nav-logo" href="#hero"><span className="nav-mark" aria-hidden="true">VA</span>Vinicius Almeida</a>
        <ul className="nav-links" id="navLinks" data-open={menuOpen ? '' : undefined}>
          {sections.map(({href, label, mobile}) => (
            <li key={href} data-mobile={mobile ? '' : undefined}>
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
          <button className="theme-btn" type="button" aria-label={dark ? 'Ativar modo claro' : 'Ativar modo escuro'} onClick={event => {
            const rect = event.currentTarget.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            const next = !dark;
            escolhaManual.current = true;
            liquidSwitch(x, y, () => {
              document.documentElement.dataset.theme = next ? 'dark' : '';
              flushSync(() => setDark(next));
            });
          }}>
            {/* A chave troca o elemento no React, então a animação do ícone
                recomeça a cada troca de tema. */}
            <svg key={dark ? 'lua' : 'sol'} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {dark ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19" />
                </>
              ) : (
                <path d="M21 13.1A9 9 0 0 1 10.9 3 9 9 0 1 0 21 13.1Z" />
              )}
            </svg>
          </button>
        </div>
      </div>
      <span className="nav-progress" ref={progresso} aria-hidden="true" />
    </nav>
  );
}
