import { smallProjects } from '../smallProjects';

export function SmallProjects() {
  return (
    <section id="small-projects" className="bleed">
      <h2 className="sec-title">Pequenos projetos</h2>
      <p className="sec-lead">Coisas menores do dia a dia, feitas para a família ou para uso próprio.</p>
      <div className="small-projects-grid">
        {smallProjects.map(project => (
          <article className="small-project-card" key={project.name}>
            <div className="small-project-header">
              <h3 className="small-project-name">{project.name}</h3>
              {project.links.length > 0 && (
                <div className="proj-links">
                  {project.links.map(({ href, label }) => (
                    <a className="project-link" key={href} href={href} target="_blank" rel="noopener">{label}</a>
                  ))}
                </div>
              )}
            </div>
            <p className="small-project-desc">{project.description}</p>
            <ul className="proj-tags">
              {project.tags.map(tag => <li className="tag" key={tag}>{tag}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
