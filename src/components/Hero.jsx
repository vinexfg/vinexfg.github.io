import { HeroTerrain } from './HeroTerrain';

export function Hero() {
  return (
    <section id="hero" className="bleed">
      <HeroTerrain />
      <div className="hero-inner">
        <div className="hero-main">
          <h1 className="hero-name">
            <span className="hero-line"><span>Vinicius</span></span>
            <span className="hero-line hero-line-out"><span>Almeida</span></span>
          </h1>
          <p className="hero-desc"><strong>Desenvolvedor Full Stack</strong> em Node.js, Express, PostgreSQL e React. Desde 2023 faço sites, sistemas e automações para pequenos negócios e profissionais.</p>
          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">Ver projetos <span className="btn-arrow" aria-hidden="true">→</span></a>
            <a href="/curriculo/curriculo-vinicius-almeida.pdf" className="btn btn-outline" download>Baixar currículo</a>
          </div>
        </div>
        <figure className="hero-portrait">
          <div className="hero-frame">
            <img className="avatar-photo" src="/assets/retrato/vinicius-almeida.webp" alt="Foto de Vinicius Almeida" width="560" height="560" decoding="async" fetchpriority="high"/>
          </div>
          <span className="hero-status"><i aria-hidden="true" />Disponível para estágio ou vaga júnior · remoto ou presencial em Natal/RN</span>
        </figure>
        <ul className="hero-meta" aria-label="Resumo">
          <li>Freelance desde 2023</li>
          <li>Eng. de Software, Estácio</li>
          <li>Natal/RN</li>
        </ul>
      </div>
    </section>
  );
}
