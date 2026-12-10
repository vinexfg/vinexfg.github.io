export function Experience() {
  return (
    <section id="experience">
        <p className="sec-label">Trajetória</p>
        <h2 className="sec-title">Experiência <em>profissional</em></h2>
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
              <h3><a href="https://lacpoint.com.br/" target="_blank" rel="noopener">LacPoint</a></h3>
              <p className="experience-role">Estagiário em Desenvolvimento Full Stack</p>
            </header>
            <div>
              <p className="skill-desc">Seis meses no time de desenvolvimento, mexendo nas três camadas do sistema: as telas em React, as rotas da API em Node.js/Express e as consultas em PostgreSQL que alimentavam os gráficos. Foi onde aprendi a acompanhar um registro do banco até ele aparecer na tela.</p>
              <ul className="experience-bullets">
                <li><strong>Telas em React:</strong> construí as telas do sistema consumindo a API em Node.js/Express, com os registros listados em tela e editáveis direto na interface.</li>
                <li><strong>Do formulário ao banco:</strong> implementei o cadastro, a consulta, a edição e a exclusão dos registros por trás dessas telas — a parte que faz o que a pessoa preenche chegar ao PostgreSQL e voltar para a interface.</li>
                <li><strong>Gráficos ligados ao banco:</strong> montei visualizações alimentadas por consultas ao PostgreSQL, para acompanhar os números do sistema sem precisar abrir o banco.</li>
                <li><strong>Depuração de ponta a ponta:</strong> quando um dado aparecia errado na tela, eu seguia o caminho inteiro — consulta, resposta da API, componente React — e isso me deu prática para achar onde o problema começa.</li>
              </ul>
            </div>
          </article>
          <article className="experience-item">
            <header>
              <p className="experience-period">out. 2024 a mar. 2025</p>
              <h3><a href="https://www.tp.com/pt-br/localizacoes/brasil/" target="_blank" rel="noopener">Teleperformance (TP)</a></h3>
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
