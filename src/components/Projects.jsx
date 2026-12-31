import { useRef, useState } from 'react';
import { projects } from '../projects';
import { Gallery, ImageDialog } from './Gallery';

function ProjectCard({ project, onOpen }) {
  return (
    <article className={project.featured ? 'proj proj-featured' : 'proj'}>
      <div className="proj-media">
        <Gallery images={project.images} onOpen={onOpen} eager={!!project.featured} />
      </div>
      <div className="proj-body">
        <h3 className="proj-name">{project.name}</h3>
        {project.result && <p className="proj-result">{project.result}</p>}
        {project.contribution && <p className="proj-contrib"><strong>Minha contribuição</strong> {project.contribution}</p>}
        <p className="proj-desc">{project.description}</p>
        <ul className="proj-tags">
          {project.tags.map(tag => <li className="tag" key={tag}>{tag}</li>)}
        </ul>
        {project.links.length > 0 && (
          <div className="proj-links">
            {project.links.map(({ href, label }) => (
              href.startsWith('/')
                ? <a className="project-link" key={href} href={href}>{label}</a>
                : <a className="project-link" key={href} href={href} target="_blank" rel="noopener">{label}</a>
            ))}
          </div>
        )}
      </div>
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
      <h2 className="sec-title">Projetos</h2>
      <p className="sec-lead">Sistemas, sites e ferramentas que construí ou ajudei a construir. As capturas usam dados fictícios de demonstração.</p>
      <div className="projects-list">
        {projects.map(project => <ProjectCard key={project.name} project={project} onOpen={openImage} />)}
      </div>
      <ImageDialog image={image} onClose={closeImage} />
    </section>
  );
}
