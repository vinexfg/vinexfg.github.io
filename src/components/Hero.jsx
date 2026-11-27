export function Hero() {
  return (
    <section id="hero">
        <div>
          <p className="hero-tag">Disponível para oportunidades</p>
          <h1 className="hero-name">Vinicius<br /> <strong>Almeida</strong></h1>
          <p className="hero-desc">Desenvolvedor Full Stack com experiência em React, Node.js, Express, PostgreSQL e Python. Também trabalho com C# e ASP.NET Core.</p>
          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">Ver projetos</a>
            <a href="/assets/Curriculo_Vinicius_Almeida__.pdf" className="btn btn-outline" download>Baixar currículo</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="avatar-ring">
            <img className="avatar-photo" src="/assets/vinicius-almeida.png" alt="Foto de Vinicius Almeida" width="180" height="180"/>
          </div>
        </div>
      </section>
  );
}
