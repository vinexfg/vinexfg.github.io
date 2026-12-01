import { useEffect, useState } from 'react';

const USUARIO = 'vinexfg';
const PERFIL = `https://github.com/${USUARIO}`;
const API = 'https://api.github.com';
const CHAVE_CACHE = 'github-activity:v2';
const VALIDADE_CACHE = 30 * 60 * 1000;
const TOTAL_DESTAQUES = 4;
const DIAS_MAPA = 90;

const CORES = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'C#': '#178600',
  Java: '#b07219',
  Shell: '#89e051',
  'Jupyter Notebook': '#da5b0b',
  Dockerfile: '#384d54',
  'C++': '#f34b7d',
  Go: '#00add8',
  Rust: '#dea584',
  Ruby: '#701516',
  PHP: '#4f5d95',
};

const corDa = nome => CORES[nome] || '#8b949e';

const dataCurta = iso =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso));

// Datas do mapa vêm como AAAA-MM-DD: formata em UTC para não voltar um dia.
const diaCurto = iso =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`)
  );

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

// Arredonda mantendo a soma em 100%.
function comPercentuais(itens) {
  const total = itens.reduce((soma, item) => soma + item.peso, 0) || 1;
  const brutos = itens.map(item => ({ ...item, exato: (item.peso / total) * 100 }));
  const saida = brutos.map(item => ({ ...item, pct: Math.floor(item.exato) }));
  const sobra = 100 - saida.reduce((soma, item) => soma + item.pct, 0);
  [...saida]
    .map((item, indice) => ({ indice, resto: item.exato - item.pct }))
    .sort((a, b) => b.resto - a.resto)
    .slice(0, sobra)
    .forEach(({ indice }) => { saida[indice].pct += 1; });
  return saida;
}

// Eventos públicos dos últimos 90 dias, alinhados em semanas de domingo a sábado.
function montarAtividade(eventos) {
  const hoje = new Date();
  hoje.setUTCHours(0, 0, 0, 0);
  const inicio = new Date(hoje);
  inicio.setUTCDate(inicio.getUTCDate() - (DIAS_MAPA - 1));
  inicio.setUTCDate(inicio.getUTCDate() - inicio.getUTCDay());

  const porDia = new Map();
  for (const evento of eventos) {
    if (!evento?.created_at) continue;
    const chave = evento.created_at.slice(0, 10);
    porDia.set(chave, (porDia.get(chave) || 0) + 1);
  }

  const dias = [];
  const cursor = new Date(inicio);
  while (cursor <= hoje) {
    const chave = cursor.toISOString().slice(0, 10);
    dias.push({ data: chave, contagem: porDia.get(chave) || 0 });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  while (dias.length % 7 !== 0) dias.push({ data: null, contagem: -1 });

  const contagens = dias.map(dia => Math.max(dia.contagem, 0));
  const maximo = Math.max(1, ...contagens);
  const total = contagens.reduce((soma, valor) => soma + valor, 0);
  const diasAtivos = contagens.filter(valor => valor > 0).length;

  return {
    dias: dias.map(dia => ({
      data: dia.data,
      contagem: Math.max(dia.contagem, 0),
      nivel: dia.contagem > 0 ? Math.min(4, Math.ceil((dia.contagem / maximo) * 4)) : 0,
    })),
    total,
    diasAtivos,
    desde: dias[0].data,
  };
}

function montarDestaques(repos) {
  return repos
    .filter(repo => !repo.fork && repo.description && repo.description.length >= 20)
    .sort(
      (a, b) =>
        (b.stargazers_count || 0) - (a.stargazers_count || 0) ||
        new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0)
    )
    .slice(0, TOTAL_DESTAQUES)
    .map(repo => ({
      nome: repo.name,
      url: repo.html_url,
      descricao: repo.description,
      linguagem: repo.language,
      estrelas: repo.stargazers_count || 0,
    }));
}

async function buscarEventos(sinal) {
  try {
    const resposta = await fetch(`${API}/users/${USUARIO}/events/public?per_page=100`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: sinal,
    });
    if (!resposta.ok) return null;
    const eventos = await resposta.json();
    if (!Array.isArray(eventos) || !eventos.length) return null;
    return montarAtividade(eventos);
  } catch (erro) {
    if (erro.name === 'AbortError') throw erro;
    return null; // sem mapa é melhor que seção quebrada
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

  const proprios = repos.filter(repo => !repo.fork);
  const contagem = new Map();
  proprios.forEach(repo => {
    if (repo.language) contagem.set(repo.language, (contagem.get(repo.language) || 0) + 1);
  });

  const linguagens = comPercentuais(
    [...contagem.entries()].map(([nome, peso]) => ({ nome, peso })).sort((a, b) => b.peso - a.peso)
  ).slice(0, 5);

  const ultimoPush = repos
    .map(repo => repo.pushed_at)
    .filter(Boolean)
    .sort()
    .pop();

  const atividade = await buscarEventos(sinal);

  return {
    repositorios: perfil.public_repos ?? repos.length,
    estrelas: repos.reduce((soma, repo) => soma + (repo.stargazers_count || 0), 0),
    seguidores: perfil.followers ?? 0,
    linguagens,
    ultimoPush,
    destaques: montarDestaques(repos),
    atividade,
  };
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
      <h2 className="sec-title" id="github-title">Atividade no GitHub</h2>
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
        <>
          <div className="gh-stats">
            <article className="gh-stat">
              <p className="gh-stat-lbl">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/></svg>
                Repositórios
              </p>
              <strong className="gh-stat-num">{dados.repositorios}</strong>
            </article>
            <article className="gh-stat">
              <p className="gh-stat-lbl">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/></svg>
                Estrelas
              </p>
              <strong className="gh-stat-num">{dados.estrelas}</strong>
            </article>
            <article className="gh-stat">
              <p className="gh-stat-lbl">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M5.5 3.5a2 2 0 1 1 4 0 2 2 0 0 1-4 0ZM2 5.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm9 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM8 7a3 3 0 0 0-3 3v1h6v-1a3 3 0 0 0-3-3ZM3.5 8.5A2.5 2.5 0 0 0 1 11v1h2.5v-1c0-.75.22-1.44.6-2.02a4.6 4.6 0 0 0-.6-.48Zm9 0a4.6 4.6 0 0 0-.6.48c.38.58.6 1.27.6 2.02v1H15v-1a2.5 2.5 0 0 0-2.5-2.5Z"/></svg>
                Seguidores
              </p>
              <strong className="gh-stat-num">{dados.seguidores}</strong>
            </article>
          </div>

          <div className="gh-panel">
            <div className="gh-panel-head">
              <h3>Linguagens por repositório</h3>
              <a className="gh-profile-link" href={PERFIL} target="_blank" rel="noopener">@{USUARIO} ↗</a>
            </div>

            <div className="gh-bar" role="img" aria-label={dados.linguagens.map(l => `${l.nome} ${l.pct}%`).join(', ')}>
              {dados.linguagens.map(lingua => (
                <span
                  key={lingua.nome}
                  style={{ flex: `${lingua.pct} 0 0%`, background: corDa(lingua.nome) }}
                  title={`${lingua.nome} · ${lingua.pct}%`}
                />
              ))}
            </div>

            <ul className="gh-legend">
              {dados.linguagens.map(lingua => (
                <li key={lingua.nome}>
                  <span className="gh-dot" style={{ background: corDa(lingua.nome) }} aria-hidden="true" />
                  {lingua.nome} <span className="gh-pct">{lingua.pct}%</span>
                </li>
              ))}
            </ul>

            {dados.ultimoPush && (
              <p className="gh-foot">
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="8" cy="8" r="6.4" /><path d="M8 4.6V8l2.6 1.7" strokeLinecap="round" /></svg>
                Último push em {dataCurta(dados.ultimoPush)}
              </p>
            )}
          </div>

          {dados.atividade && (
            <div className="gh-panel">
              <div className="gh-panel-head">
                <h3>Atividade pública</h3>
                <span className="gh-heat-total">
                  {dados.atividade.total} eventos · {dados.atividade.diasAtivos} dias ativos
                </span>
              </div>
              <div
                className="gh-heat"
                role="img"
                aria-label={`Mapa dos últimos 90 dias de atividade pública: ${dados.atividade.total} eventos em ${dados.atividade.diasAtivos} dias.`}
              >
                {dados.atividade.dias.map((dia, indice) => (
                  <span
                    key={dia.data || `vazio-${indice}`}
                    className="gh-heat-cell"
                    data-level={dia.nivel}
                    title={dia.data ? `${dia.contagem} evento${dia.contagem === 1 ? '' : 's'} em ${diaCurto(dia.data)}` : undefined}
                  />
                ))}
              </div>
              <div className="gh-heat-legend" aria-hidden="true">
                <span>menos</span>
                {[0, 1, 2, 3, 4].map(nivel => (
                  <span key={nivel} className="gh-heat-cell" data-level={nivel} />
                ))}
                <span>mais</span>
              </div>
              <p className="gh-foot">
                Eventos públicos que o GitHub expõe nos últimos 90 dias — não é o calendário completo de commits.
              </p>
            </div>
          )}

          {dados.destaques?.length > 0 && (
            <div className="gh-panel">
              <div className="gh-panel-head">
                <h3>Repositórios em destaque</h3>
                <a className="gh-profile-link" href={`${PERFIL}?tab=repositories`} target="_blank" rel="noopener">todos ↗</a>
              </div>
              <ul className="gh-repos">
                {dados.destaques.map(repo => (
                  <li key={repo.url}>
                    <a className="gh-repo" href={repo.url} target="_blank" rel="noopener">
                      <span className="gh-repo-name">{repo.nome}</span>
                      <span className="gh-repo-desc">{repo.descricao}</span>
                      <span className="gh-repo-meta">
                        {repo.linguagem && (
                          <>
                            <span className="gh-dot" style={{ background: corDa(repo.linguagem) }} aria-hidden="true" />
                            {repo.linguagem}
                          </>
                        )}
                        {repo.estrelas > 0 && <span>★ {repo.estrelas}</span>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}
