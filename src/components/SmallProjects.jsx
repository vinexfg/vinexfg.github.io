import { smallProjects } from '../smallProjects';

export function SmallProjects() {
  return (
    <section id="small-projects">
      <p className="sec-label">Pequenos projetos</p>
      <h2 className="sec-title">Pequenos <em>projetos</em></h2>
      <p className="small-projects-note">Trabalhos menores do dia a dia, para a família ou para uso próprio.</p>
      <div className="small-projects-grid">
        {smallProjects.map(project => (
          <article className="small-project-card" key={project.name}>
            <div className="small-project-header">
              <h3 className="small-project-name">{project.name}</h3>
              {project.links.length > 0 && (
                <div className="project-links">
                  {project.links.map(({ href, label }) => (
                    <a className="project-link" key={href} href={href} target="_blank" rel="noopener">{label}</a>
                  ))}
                </div>
              )}
            </div>
            <p className="small-project-desc">{project.description}</p>
            <div className="project-tags">
              {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
