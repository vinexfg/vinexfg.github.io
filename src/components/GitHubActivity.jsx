import { useEffect, useRef, useState } from 'react';

const USUARIO = 'vinexfg';
const PERFIL = `https://github.com/${USUARIO}`;
const API = 'https://api.github.com';
const CHAVE_CACHE = 'github-activity:v5';
const VALIDADE_CACHE = 30 * 60 * 1000;

function lerCache() {
  try {
    const bruto = sessionStorage.getItem(CHAVE_CACHE);
    if (!bruto) return null;
    const { quando, dados } = JSON.parse(bruto);
    if (!dados || Date.now() - quando > VALIDADE_CACHE) return null;
    return dados;
  } catch {
    return null;
  }
}

function gravarCache(dados) {
  try {
    sessionStorage.setItem(CHAVE_CACHE, JSON.stringify({ quando: Date.now(), dados }));
  } catch {
    /* sessão sem storage: segue sem cache */
  }
}

async function buscarAtividade(sinal) {
  const cabecalhos = { Accept: 'application/vnd.github+json' };
  const [reposResposta, perfilResposta] = await Promise.all([
    fetch(`${API}/users/${USUARIO}/repos?per_page=100&sort=pushed&direction=desc`, { headers: cabecalhos, signal: sinal }),
    fetch(`${API}/users/${USUARIO}`, { headers: cabecalhos, signal: sinal }),
  ]);

  if (!reposResposta.ok || !perfilResposta.ok) {
    throw new Error(`GitHub respondeu ${reposResposta.status}/${perfilResposta.status}`);
  }

  const repos = await reposResposta.json();
  const perfil = await perfilResposta.json();
  if (!Array.isArray(repos)) throw new Error('Resposta inesperada da API do GitHub');

  return {
    repositorios: perfil.public_repos ?? repos.length,
    estrelas: repos.reduce((soma, repo) => soma + (repo.stargazers_count || 0), 0),
    seguidores: perfil.followers ?? 0,
  };
}

// Número que sobe de 0 até o valor quando aparece na tela.
function Contar({ valor }) {
  const alvo = useRef(null);
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    const no = alvo.current;
    if (!no) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setAtual(valor);
      return;
    }

    let raf = 0;
    let inicio = 0;
    const duracao = 900;

    function animar(agora) {
      if (!inicio) inicio = agora;
      const passo = Math.min(1, (agora - inicio) / duracao);
      setAtual(valor * (1 - Math.pow(1 - passo, 3)));
      if (passo < 1) raf = requestAnimationFrame(animar);
    }

    const observador = new IntersectionObserver(entradas => {
      if (!entradas[0].isIntersecting) return;
      observador.disconnect();
      raf = requestAnimationFrame(animar);
    }, { threshold: 0.4 });

    observador.observe(no);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor]);

  return <strong className="gh-stat-num" ref={alvo}>{Math.round(atual)}</strong>;
}

export function GitHubActivity() {
  const [dados, setDados] = useState(() => lerCache());
  const [falhou, setFalhou] = useState(false);

  useEffect(() => {
    if (dados) return;
    const controle = new AbortController();
    let vivo = true;

    buscarAtividade(controle.signal)
      .then(resultado => {
        if (!vivo) return;
        setDados(resultado);
        gravarCache(resultado);
      })
      .catch(erro => {
        if (!vivo || erro.name === 'AbortError') return;
        setFalhou(true);
      });

    return () => {
      vivo = false;
      controle.abort();
    };
  }, [dados]);

  const anuncio = dados
    ? `Atividade do GitHub carregada: ${dados.repositorios} repositórios públicos.`
    : falhou
      ? 'Não foi possível carregar a atividade do GitHub.'
      : 'Carregando atividades do GitHub.';

  return (
    <section id="github" aria-labelledby="github-title">
      <p className="sec-label">No código</p>
      <h2 className="sec-title" id="github-title">Atividade no <em>GitHub</em></h2>
      <p className="gh-lead">Números reais, direto da API pública do GitHub.</p>
      <p className="sr-only" aria-live="polite">{anuncio}</p>

      {falhou && !dados && (
        <p className="gh-status">
          Não consegui falar com a API do GitHub agora. Os números continuam no{' '}
          <a href={PERFIL} target="_blank" rel="noopener">meu perfil</a>.
        </p>
      )}

      {!falhou && !dados && <p className="gh-status">Carregando atividades…</p>}

      {dados && (
        <div className="gh-stats">
          <article className="gh-stat">
            <p className="gh-stat-lbl">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/></svg>
              Repositórios
            </p>
            <Contar valor={dados.repositorios} />
          </article>
          <article className="gh-stat">
            <p className="gh-stat-lbl">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg>
              Estrelas
            </p>
            <Contar valor={dados.estrelas} />
          </article>
          <article className="gh-stat">
            <p className="gh-stat-lbl">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M5.5 3.5a2 2 0 1 1 4 0 2 2 0 0 1-4 0ZM2 5.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm9 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM8 7a3 3 0 0 0-3 3v1h6v-1a3 3 0 0 0-3-3ZM3.5 8.5A2.5 2.5 0 0 0 1 11v1h2.5v-1c0-.75.22-1.44.6-2.02a4.6 4.6 0 0 0-.6-.48Zm9 0a4.6 4.6 0 0 0-.6.48c.38.58.6 1.27.6 2.02v1H15v-1a2.5 2.5 0 0 0-2.5-2.5Z"/></svg>
              Seguidores
            </p>
            <Contar valor={dados.seguidores} />
          </article>
        </div>
      )}
    </section>
  );
}
