import { HeroGrid } from './HeroGrid';

export function Hero() {
  return (
    <section id="hero">
        <HeroGrid />
        <div className="hero-copy">
          <p className="hero-tag">Disponível para estágio ou júnior remoto</p>
          <h1 className="hero-name"><span>Vinicius</span>{' '}<strong>Almeida</strong></h1>
          <p className="hero-desc"><strong>Desenvolvedor Full Stack com foco em Node.js.</strong> Crio aplicações web com Express, PostgreSQL e React.</p>
          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">Ver projetos</a>
            <a href="/curriculo/curriculo-vinicius-almeida.pdf" className="btn btn-outline" download>Baixar currículo</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="avatar-ring">
            <img className="avatar-photo" src="/assets/retrato/vinicius-almeida.webp" alt="Foto de Vinicius Almeida" width="560" height="560" decoding="async" fetchpriority="high"/>
          </div>
        </div>
        <span className="grain" aria-hidden="true" />
        <span className="hero-frame" aria-hidden="true" />
        <span className="hero-edge" aria-hidden="true" />
      </section>
  );
}
