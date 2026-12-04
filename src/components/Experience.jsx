export function Experience() {
  return (
    <section id="experience">
        <p className="sec-label">Trajetória</p>
        <h2 className="sec-title">Experiência profissional</h2>
        <div className="experience-list">
          <article className="experience-item">
            <header>
              <p className="experience-period">2023 – atual · sob demanda</p>
              <h3>Freelance</h3>
              <p className="experience-role">Desenvolvedor de software para clientes</p>
            </header>
            <div>
              <p className="skill-desc">Há três anos desenvolvo sites, sistemas e automações sob demanda para pequenos negócios e profissionais: entendo o problema, defino escopo e prazo direto com o cliente e entrego em React, Node.js e PostgreSQL.</p>
              <ul className="experience-bullets">
                <li><strong>Do escopo à entrega:</strong> conversa direta com quem contrata para entender o problema, combinar o que entra no projeto e acertar o prazo.</li>
                <li><strong>Stack:</strong> React no front-end, Node.js com Express no back-end e PostgreSQL para os dados, com versionamento em Git.</li>
                <li><strong>Automações:</strong> rotinas que substituem tarefas manuais e repetitivas no dia a dia do negócio.</li>
              </ul>
            </div>
          </article>
          <article className="experience-item">
            <header>
              <p className="experience-period">2025 · 6 meses</p>
              <h3><a href="https://lacpoint.com.br/">LacPoint</a></h3>
              <p className="experience-role">Estagiário em Desenvolvimento Full Stack</p>
            </header>
            <div>
              <p className="skill-desc">Ao longo dos seis meses, trabalhei na interface e nas operações de dados do sistema: React no front-end consumindo a API em Node.js/Express, com PostgreSQL por trás.</p>
              <ul className="experience-bullets">
                <li><strong>Front-end em React:</strong> desenvolvi telas que consomem a API em Node.js/Express e mantêm os dados do sistema visíveis e editáveis.</li>
                <li><strong>CRUD:</strong> implementei as operações de cadastro, leitura, edição e exclusão dos registros usados pelas telas.</li>
                <li><strong>Gráficos:</strong> criei visualizações a partir de consultas ao PostgreSQL para acompanhar os números do sistema.</li>
                <li><strong>Integração:</strong> acompanhei o caminho completo de cada informação, da consulta no banco até a renderização na interface.</li>
              </ul>
            </div>
          </article>
          <article className="experience-item">
            <header>
              <p className="experience-period">out. 2024 a mar. 2025</p>
              <h3><a href="https://www.tp.com/pt-br/localizacoes/brasil/">Teleperformance (TP)</a></h3>
              <p className="experience-role">Expert em Atendimento ao Cliente</p>
            </header>
            <div>
              <p className="skill-desc">Atendimento ao cliente em uma operação terceirizada para a Amazon: esclarecimento de dúvidas e acompanhamento das solicitações até a resolução.</p>
              <ul className="experience-bullets">
                <li><strong>Operação Amazon:</strong> atendimento dentro da conta da Amazon, seguindo os procedimentos e o padrão de atendimento definidos pelo cliente.</li>
                <li><strong>Suporte ao cliente:</strong> análise de cada caso, explicação do que aconteceu e orientação sobre o próximo passo.</li>
                <li><strong>Registro e acompanhamento:</strong> cada solicitação fica documentada até ser concluída.</li>
              </ul>
            </div>
          </article>
        </div>
      </section>
  );
}
