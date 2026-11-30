export function Experience() {
  return (
    <section id="experience">
        <p className="sec-label">Trajetória</p>
        <h2 className="sec-title">Experiência profissional</h2>
        <div className="experience-list">
          <article className="experience-item">
            <header>
              <h3>Freelance</h3>
              <p className="experience-period">2023 – atual · sob demanda</p>
            </header>
            <div>
              <p className="experience-role">Desenvolvedor de software para clientes</p>
              <p className="skill-desc">Há três anos desenvolvo sites, sistemas e automações sob demanda para pequenos negócios e profissionais: entendo o problema, defino escopo e prazo direto com o cliente e entrego em React, Node.js e PostgreSQL.</p>
            </div>
          </article>
          <article className="experience-item">
            <header>
              <h3><a href="https://lacpoint.com.br/">LacPoint</a></h3>
              <p className="experience-period">2025 · 6 meses</p>
            </header>
            <div>
              <p className="experience-role">Estagiário em Desenvolvimento Full Stack</p>
              <p className="skill-desc">Desenvolvi interfaces, implementei operações de CRUD e criei gráficos com dados do banco.</p>
            </div>
          </article>
          <article className="experience-item">
            <header>
              <h3><a href="https://www.tp.com/pt-br/localizacoes/brasil/">Teleperformance (TP)</a></h3>
              <p className="experience-period">out. 2024 a mar. 2025</p>
            </header>
            <div>
              <p className="experience-role">Expert em Atendimento ao Cliente</p>
              <p className="skill-desc">Atendimento e suporte a clientes, com esclarecimento de dúvidas e auxílio na resolução de solicitações.</p>
            </div>
          </article>
        </div>
      </section>
  );
}
