export function Skills() {
  return (
    <section id="skills">
        <p className="sec-label">Especialidades</p>
        <h2 className="sec-title">Habilidades técnicas</h2>
        <div className="skills-grid">
          <div className="skill-card">
            <div className="skill-icon">🐍</div>
            <p className="skill-name">Python</p>
            <p className="skill-desc">Desenvolvimento back-end, automação, scripts e integração com APIs REST.</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">⚛️</div>
            <p className="skill-name">React</p>
            <p className="skill-desc">Criação de interfaces modernas com componentes reutilizáveis, hooks e estado global.</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">🟢</div>
            <p className="skill-name">Node.js & Express</p>
            <p className="skill-desc">Criação de APIs REST com autenticação JWT, middlewares de segurança e arquitetura em camadas.</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon" aria-hidden="true">⚙️</div>
            <p className="skill-name">C# e ASP.NET Core</p>
            <p className="skill-desc">Desenvolvimento back-end com C# e ASP.NET Core.</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">🌐</div>
            <p className="skill-name">HTML & CSS</p>
            <p className="skill-desc">Estruturação e estilização de interfaces web responsivas, acessíveis e modernas.</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">⚡</div>
            <p className="skill-name">JavaScript</p>
            <p className="skill-desc">Lógica client-side, manipulação do DOM, eventos e integração com APIs externas.</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">🔷</div>
            <p className="skill-name">TypeScript</p>
            <p className="skill-desc">Tipagem estática, interfaces e desenvolvimento seguro para aplicações front-end e back-end.</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">🗄️</div>
            <p className="skill-name">PostgreSQL</p>
            <p className="skill-desc">Modelagem relacional, queries avançadas, joins e otimização de banco de dados.</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">🗄️</div>
            <p className="skill-name">MySQL</p>
            <p className="skill-desc">Banco de dados relacional com foco em modelagem, consultas e performance.</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">📊</div>
            <p className="skill-name">Power BI</p>
            <p className="skill-desc">Criação de dashboards interativos e visualização de dados para tomada de decisão.</p>
          </div>
          <div className="skill-card">
            <div className="skill-icon">🔧</div>
            <p className="skill-name">Git & GitHub</p>
            <p className="skill-desc">Versionamento de código, colaboração em equipe e gestão de repositórios.</p>
          </div>
        </div>
      </section>
  );
}

export function Certificates() {
  return (
    <section id="certs">
        <p className="sec-label">Formação</p>
        <h2 className="sec-title">Formação e certificados</h2>
        <article className="cert-card" style={{ marginBottom: "1rem" }}>
          <div className="cert-icon" aria-hidden="true">🎓</div>
          <div className="cert-body">
            <h3 className="cert-name">Engenharia de Software</h3>
            <p className="cert-issuer">Estácio · Graduação</p>
            <span className="cert-badge">Em andamento</span>
          </div>
        </article>
        <article className="cert-card" style={{ marginBottom: "1rem" }}>
          <div className="cert-icon" aria-hidden="true">🎓</div>
          <div className="cert-body">
            <h3 className="cert-name">Técnico em Análise e Desenvolvimento de Sistemas</h3>
            <p className="cert-issuer">SENAC · Curso técnico</p>
            <span className="cert-badge">Em andamento</span>
          </div>
        </article>
        <div className="certs-grid">
          <a className="cert-card" href="/certificados/FULLSTACK.pdf" target="_blank" rel="noopener">
            <div className="cert-icon">🎓</div>
            <div className="cert-body">
              <p className="cert-name">Desenvolvimento Full Stack</p>
              <p className="cert-issuer">SENAC · 2026</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="/certificados/python-com-ia.pdf" target="_blank" rel="noopener">
            <div className="cert-icon">🐍</div>
            <div className="cert-body">
              <p className="cert-name">Aperfeiçoamento em Python com IA</p>
              <p className="cert-issuer">SENAC · Junho 2026</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="/certificados/power-bi-basico.pdf" target="_blank" rel="noopener">
            <div className="cert-icon">📊</div>
            <div className="cert-body">
              <p className="cert-name">Power BI Básico</p>
              <p className="cert-issuer">SENAC</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-e48ea78b-fc7e-4b94-aa86-b176839190d6/" target="_blank" rel="noopener">
            <div className="cert-icon">⚡</div>
            <div className="cert-body">
              <p className="cert-name">JavaScript do Zero ao Avançado 2025</p>
              <p className="cert-issuer">Udemy · Novembro 2025</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-50d1f3df-8229-4954-a301-7dc8660008fa/" target="_blank" rel="noopener">
            <div className="cert-icon">⚡</div>
            <div className="cert-body">
              <p className="cert-name">JavaScript</p>
              <p className="cert-issuer">Udemy · Novembro 2025</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-5e2facf7-8439-4609-9896-5974b2b34c22/" target="_blank" rel="noopener">
            <div className="cert-icon">🗄️</div>
            <div className="cert-body">
              <p className="cert-name">Banco de Dados SQL do Zero ao Avançado</p>
              <p className="cert-issuer">Udemy · Março 2026</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-ec92ebf5-56d6-4589-98a0-92fb0f42e491/" target="_blank" rel="noopener">
            <div className="cert-icon">🗄️</div>
            <div className="cert-body">
              <p className="cert-name">Banco de Dados SQLite com Python 3</p>
              <p className="cert-issuer">Udemy · Agosto 2024</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-f3d1968c-6f16-4864-9328-eff4a8b5a954/" target="_blank" rel="noopener">
            <div className="cert-icon">💡</div>
            <div className="cert-body">
              <p className="cert-name">Algoritmos e Lógica de Programação — Curso Completo</p>
              <p className="cert-issuer">Udemy · Junho 2024</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="https://udemy-certificate.s3.amazonaws.com/pdf/UC-53333fcc-c949-4faa-82c3-a54de285cff7.pdf" target="_blank" rel="noopener">
            <div className="cert-icon">🐍</div>
            <div className="cert-body">
              <p className="cert-name">Programação Python do Zero ao Avançado + Projetos Reais</p>
              <p className="cert-issuer">Udemy · Junho 2024</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="https://www.udemy.com/certificate/UC-ca0a657a-b0fc-48b3-b344-b2e66596449d/" target="_blank" rel="noopener">
            <div className="cert-icon">💻</div>
            <div className="cert-body">
              <p className="cert-name">Fundamentos de Programação — Aprenda do Zero!</p>
              <p className="cert-issuer">Udemy · Março 2024</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <a className="cert-card" href="https://www.cursoenvideo.com/certificates/certificado/?course_id=41356&cert-nonce=28ab4e2f46" target="_blank" rel="noopener">
            <div className="cert-icon">🔧</div>
            <div className="cert-body">
              <p className="cert-name">Git e GitHub</p>
              <p className="cert-issuer">Curso em Vídeo · Março 2024</p>
              <span className="cert-badge">↗ ver certificado</span>
            </div>
          </a>
          <div className="cert-card" style={{ cursor: "default" }}>
            <div className="cert-icon">🤖</div>
            <div className="cert-body">
              <p className="cert-name">Mestres da Automação</p>
              <p className="cert-issuer">Mestres da Automação · Fevereiro 2025</p>
              <span className="cert-badge" style={{ background: "var(--tag-bg)", color: "var(--muted)" }}>30 horas</span>
            </div>
          </div>
          <div className="cert-card" style={{ cursor: "default" }}>
            <div className="cert-icon">🏛️</div>
            <div className="cert-body">
              <p className="cert-name">Inteligência Estratégica</p>
              <p className="cert-issuer">UNIFACEX · Dezembro 2023</p>
              <span className="cert-badge" style={{ background: "var(--tag-bg)", color: "var(--muted)" }}>Conclusão</span>
            </div>
          </div>
        </div>
      </section>
  );
}

export function About() {
  return (
    <section id="about">
        <p className="sec-label">Quem sou</p>
        <h2 className="sec-title">Sobre mim</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>Desenvolvo aplicações Full Stack com Node.js e Express no back-end, PostgreSQL no banco de dados e React na interface. Trabalho com arquitetura em camadas, testes automatizados e integração contínua.</p>
            <p className="sec-label" style={{ marginTop: "1.5rem", marginBottom: "0.75rem" }}>Leituras técnicas</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
              <li style={{ fontSize: "14px", color: "var(--muted)", display: "flex", alignItems: "center", gap: "8px" }}><span style={{ color: "var(--accent)", fontFamily: "'DM Mono',monospace" }}>→</span> Arquitetura Limpa — Robert C. Martin</li>
              <li style={{ fontSize: "14px", color: "var(--muted)", display: "flex", alignItems: "center", gap: "8px" }}><span style={{ color: "var(--accent)", fontFamily: "'DM Mono',monospace" }}>→</span> Refatoração com CSS — Enduring CSS</li>
              <li style={{ fontSize: "14px", color: "var(--muted)", display: "flex", alignItems: "center", gap: "8px" }}><span style={{ color: "var(--accent)", fontFamily: "'DM Mono',monospace" }}>→</span> Aprendendo SQL — Alan Beaulieu</li>
              <li style={{ fontSize: "14px", color: "var(--muted)", display: "flex", alignItems: "center", gap: "8px" }}>
                <span aria-hidden="true" style={{ color: "var(--accent)", fontFamily: "'DM Mono',monospace" }}>→</span>
                <span><a href="https://www.oreilly.com/library/view/aprende-a-utilizar/9798341641600/" target="_blank" rel="noopener" style={{ color: "inherit" }}>Aprendendo Domain-Driven Design (DDD)</a> — Vlad Khononov</span>
              </li>
              <li style={{ fontSize: "14px", color: "var(--muted)", display: "flex", alignItems: "center", gap: "8px" }}>
                <span aria-hidden="true" style={{ color: "var(--accent)", fontFamily: "'DM Mono',monospace" }}>→</span>
                <span><a href="https://www.oreilly.com/library/view/fundamentals-of-software-architecture/9781492043447/" target="_blank" rel="noopener" style={{ color: "inherit" }}>Fundamentos da Arquitetura de Software</a> — Mark Richards e Neal Ford</span>
              </li>
            </ul>
          </div>
          <div className="about-stats">
            <div className="stat-box">
              <span className="stat-num">688</span>
              <p className="stat-lbl">Contribuições em 2026</p>
            </div>
            <div className="stat-box">
              <span className="stat-num">30+</span>
              <p className="stat-lbl">Repositórios</p>
            </div>
            <div className="stat-box">
              <span className="stat-num">96%</span>
              <p className="stat-lbl">Taxa de commits</p>
            </div>
            <div className="stat-box">
              <span className="stat-num">8+</span>
              <p className="stat-lbl">Tecnologias</p>
            </div>
          </div>
        </div>
      </section>
  );
}
