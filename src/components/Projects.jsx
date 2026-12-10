import { useRef, useState } from 'react';
import { projects } from '../projects';
import { Gallery, ImageDialog } from './Gallery';

function ProjectCard({ project, onOpen }) {
  return (
    <article className={project.featured ? 'project-card project-card-featured' : 'project-card'}>
      <div className="project-copy">
        <div className="project-header">
          <h3 className="project-name">{project.name}</h3>
          {project.links.length > 0 && (
            <div className="project-links">
              {project.links.map(({ href, label }) => (
                href.startsWith('/')
                  ? <a className="project-link" key={href} href={href}>{label}</a>
                  : <a className="project-link" key={href} href={href} target="_blank" rel="noopener">{label}</a>
              ))}
            </div>
          )}
        </div>
        {project.result && <p className="project-result"><strong>{project.result}</strong></p>}
        {project.contribution && <p className="project-contribution"><strong>Minha contribuição</strong> {project.contribution}</p>}
        {!project.featured && project.images && <Gallery images={project.images} onOpen={onOpen} />}
        <p className="project-desc">{project.description}</p>
        <div className="project-tags">
          {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
        </div>
      </div>
      {project.featured && <Gallery images={project.images} onOpen={onOpen} eager />}
    </article>
  );
}

export function Projects() {
  const [image, setImage] = useState(null);
  const trigger = useRef(null);

  function openImage(selection, link) {
    trigger.current = link;
    setImage(selection);
  }

  function closeImage() {
    setImage(null);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <section id="projects">
      <p className="sec-label">Portfólio</p>
      <h2 className="sec-title">Projetos no <em>GitHub</em></h2>
      <p className="projects-note">Capturas com dados fictícios de demonstração.</p>
      <div className="projects-grid">
        {projects.map(project => <ProjectCard key={project.name} project={project} onOpen={openImage} />)}
      </div>
      <ImageDialog image={image} onClose={closeImage} />
    </section>
  );
}
