import { useEffect, useRef, useState } from 'react';
import { projects } from '../projects';
import { ReadingShelf } from './ReadingShelf';

const skillGroups = [
  {
    title: 'Back-end e APIs',
    description: 'APIs REST com autenticação JWT, arquitetura em camadas e automação de tarefas.',
    tools: ['Node.js', 'Express', 'Python', 'C#', 'ASP.NET Core'],
  },
  {
    title: 'Front-end',
    description: 'Interfaces responsivas e acessíveis, com componentes reutilizáveis e integração com APIs.',
    tools: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Banco de dados e BI',
    description: 'Modelagem relacional, consultas SQL, otimização de desempenho e criação de dashboards.',
    tools: ['PostgreSQL', 'MySQL', 'Power BI'],
  },
  {
    title: 'Versionamento e entrega',
    description: 'Colaboração em repositórios, testes automatizados e integração contínua.',
    tools: ['Git', 'GitHub', 'GitHub Actions', 'Vitest'],
  },
  {
    title: 'Infraestrutura',
    description: 'Deploy de aplicações web e automação de testes de restauração de backups do PostgreSQL em ambientes isolados.',
    tools: ['Railway', 'Render', 'Vercel', 'PowerShell'],
    caseStudy: '/projeto/backup-restore-checker/',
  },
];

export function Skills() {
  return (
    <section id="skills">
      <p className="sec-label">Especialidades</p>
      <h2 className="sec-title">Habilidades <em>técnicas</em></h2>
      <div className="skills-grid">
        {skillGroups.map(({ title, description, tools, caseStudy }) => (
          <article className="skill-card" key={title}>
            <h3 className="skill-name">{title}</h3>
            <p className="skill-desc">{description}</p>
            <ul className="skill-tools">
              {tools.map(tool => <li key={tool}>{tool}</li>)}
            </ul>
            {caseStudy && <a className="skill-case-link" href={caseStudy}>Ver na prática</a>}
          </article>
        ))}
      </div>
    </section>
  );
}


export function Certificates() {
  const [maisCursos, setMaisCursos] = useState(false);

  return (
    <section id="certs">
        <p className="sec-label">Formação</p>
        <h2 className="sec-title">Formação e <em>certificados</em></h2>
        <article className="cert-card cert-card-formation">
          <span className="cert-icon" data-tone="estacio" aria-hidden="true">ES</span>
          <div className="cert-body">
            <h3 className="cert-name">Engenharia de Software</h3>
            <p className="cert-issuer">Estácio · Graduação</p>
            <span className="cert-badge">Em andamento</span>
          </div>
        </article>
        <article className="cert-card cert-card-formation">
          <span className="cert-icon" data-tone="senac" aria-hidden="true">SEN</span>
          <div className="cert-body">
            <h3 className="cert-name">Técnico em Análise e Desenvolvimento de Sistemas</h3>
            <p className="cert-issuer">SENAC · Curso técnico</p>
            <span className="cert-badge">Em andamento</span>
          </div>
        </article>
        <div className="certs-grid">
          <a className="cert-card" href="/certificados/FULLSTACK.pdf" target="_blank" rel="noopener">
            <span className="cert-icon" data-tone="senac" aria-hidden="true">SEN</span>
            <div className="cert-body">
              <p className="cert-name">Desenvolvimento Full Stack</p>
              <p className="cert-issuer">SENAC · 2026</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="/certificados/python-com-ia.pdf" target="_blank" rel="noopener">
            <span className="cert-icon" data-tone="senac" aria-hidden="true">SEN</span>
            <div className="cert-body">
              <p className="cert-name">Aperfeiçoamento em Python com IA</p>
              <p className="cert-issuer">SENAC · Junho 2026</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="/certificados/power-bi-basico.pdf" target="_blank" rel="noopener">
            <span className="cert-icon" data-tone="senac" aria-hidden="true">SEN</span>
            <div className="cert-body">
              <p className="cert-name">Power BI Básico</p>
              <p className="cert-issuer">SENAC</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-5e2facf7-8439-4609-9896-5974b2b34c22/" target="_blank" rel="noopener">
            <span className="cert-icon" data-tone="udemy" aria-hidden="true">UD</span>
            <div className="cert-body">
              <p className="cert-name">Banco de Dados SQL do Zero ao Avançado</p>
              <p className="cert-issuer">Udemy · Março 2026</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <div className="cert-card cert-card-static">
            <span className="cert-icon" data-tone="cursoemvideo" aria-hidden="true">CV</span>
            <div className="cert-body">
              <p className="cert-name">Git e GitHub</p>
              <p className="cert-issuer">Curso em Vídeo · Março 2024</p>
              <span className="cert-badge cert-badge-muted">concluído</span>
            </div>
          </div>
        </div>
        <button
          className="certs-toggle"
          type="button"
          aria-expanded={maisCursos}
          aria-controls="certsExtras"
          onClick={() => setMaisCursos(aberto => !aberto)}
        >
          {maisCursos ? 'Ocultar outros cursos' : 'Ver os outros 7 cursos'}
          <span aria-hidden="true">{maisCursos ? '↑' : '↓'}</span>
        </button>
        <div className="certs-extras" id="certsExtras" hidden={!maisCursos}>
        <p className="certs-more-title">Outros cursos e certificações</p>
        <div className="certs-grid certs-grid-compact">
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-e48ea78b-fc7e-4b94-aa86-b176839190d6/" target="_blank" rel="noopener">
            <span className="cert-icon" data-tone="udemy" aria-hidden="true">UD</span>
            <div className="cert-body">
              <p className="cert-name">JavaScript do Zero ao Avançado</p>
              <p className="cert-issuer">Udemy · Novembro 2025</p>
              <span className="cert-badge">↗ ver</span>
            </div>
          </a>
          <div className="cert-card cert-card-static">
            <span className="cert-icon" data-tone="automacao" aria-hidden="true">MA</span>
            <div className="cert-body">
              <p className="cert-name">Mestres da Automação</p>
              <p className="cert-issuer">Mestres da Automação · Fevereiro 2025</p>
              <span className="cert-badge cert-badge-muted">30 horas</span>
            </div>
          </div>
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-ec92ebf5-56d6-4589-98a0-92fb0f42e491/" target="_blank" rel="noopener">
            <span className="cert-icon" data-tone="udemy" aria-hidden="true">UD</span>
            <div className="cert-body">
              <p className="cert-name">Banco de Dados SQLite com Python 3</p>
              <p className="cert-issuer">Udemy · Agosto 2024</p>
              <span className="cert-badge">↗ ver</span>
            </div>
          </a>
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-f3d1968c-6f16-4864-9328-eff4a8b5a954/" target="_blank" rel="noopener">
            <span className="cert-icon" data-tone="udemy" aria-hidden="true">UD</span>
            <div className="cert-body">
              <p className="cert-name">Algoritmos e Lógica de Programação</p>
              <p className="cert-issuer">Udemy · Junho 2024</p>
              <span className="cert-badge">↗ ver</span>
            </div>
          </a>
          <a className="cert-card" href="https://udemy-certificate.s3.amazonaws.com/pdf/UC-53333fcc-c949-4faa-82c3-a54de285cff7.pdf" target="_blank" rel="noopener">
            <span className="cert-icon" data-tone="udemy" aria-hidden="true">UD</span>
            <div className="cert-body">
              <p className="cert-name">Programação Python do Zero ao Avançado</p>
              <p className="cert-issuer">Udemy · Junho 2024</p>
              <span className="cert-badge">↗ ver</span>
            </div>
          </a>
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-ca0a657a-b0fc-48b3-b344-b2e66596449d/" target="_blank" rel="noopener">
            <span className="cert-icon" data-tone="udemy" aria-hidden="true">UD</span>
            <div className="cert-body">
              <p className="cert-name">Fundamentos de Programação</p>
              <p className="cert-issuer">Udemy · Março 2024</p>
              <span className="cert-badge">↗ ver</span>
            </div>
          </a>
          <div className="cert-card cert-card-static">
            <span className="cert-icon" data-tone="unifacex" aria-hidden="true">UF</span>
            <div className="cert-body">
              <p className="cert-name">Inteligência Estratégica</p>
              <p className="cert-issuer">UNIFACEX · Dezembro 2023</p>
              <span className="cert-badge cert-badge-muted">Conclusão</span>
            </div>
          </div>
        </div>
        </div>
        <ReadingShelf />
      </section>
  );
}

// Números do resumo: sobem de 0 até o valor quando a seção aparece na tela.
function Contador({ valor, casas = 0, sufixo = '' }) {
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
    const duracao = 1100;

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

  const texto = atual.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });

  return (
    <span className="stat-num" ref={alvo}>{texto}{sufixo}</span>
  );
}

const aboutStats = [
  { valor: 175, rotulo: 'Testes unitários no CantinaGO' },
  { valor: 30.2, casas: 1, sufixo: '%', rotulo: 'Ganho de velocidade no atendimento' },
  { valor: 6, rotulo: 'Meses de estágio Full Stack' },
  { valor: projects.length, rotulo: 'Projetos no portfólio' },
];

export function About() {
  return (
    <section id="about">
        <p className="sec-label">Quem sou</p>
        <h2 className="sec-title">Sobre <em>mim</em></h2>
        <div className="about-grid">
          <div className="about-text">
            <p>Desenvolvo aplicações Full Stack com Node.js e Express no back-end, PostgreSQL no banco de dados e React na interface. Trabalho com arquitetura em camadas, testes automatizados e integração contínua.</p>
            <p className="about-note">Mantenho meus projetos públicos no GitHub — os números atualizados de repositórios, estrelas e linguagens ficam na seção de atividade do GitHub mais abaixo.</p>
          </div>
          <div className="about-stats">
            {aboutStats.map(({ valor, casas, sufixo, rotulo }) => (
              <div className="stat-box" key={rotulo}>
                <Contador valor={valor} casas={casas} sufixo={sufixo} />
                <p className="stat-lbl">{rotulo}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
