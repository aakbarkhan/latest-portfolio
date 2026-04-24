import { useEffect, useState } from 'react';
import { projects } from '../data/projects';

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section">
      <p className="section-kicker">Projects</p>
      <h2 className="section-title">Some of my recent work</h2>
      <p className="section-copy">
        Product-focused builds covering dashboards, commerce systems, and mobile-first experiences.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            {project.image ? (
              <button
                type="button"
                className="project-visual project-visual-button has-image"
                style={{ backgroundImage: `url(${project.image})` }}
                onClick={() => setSelectedProject(project)}
                aria-label={`View ${project.title} screenshot`}
              />
            ) : (
              <div className="project-visual" style={{ background: project.accent }} />
            )}
            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-links">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && (
        <div
          className="project-preview"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} screenshot preview`}
          onClick={() => setSelectedProject(null)}
        >
          <div className="project-preview-panel" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="project-preview-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close screenshot preview"
            >
              X
            </button>
            <img src={selectedProject.image} alt={`${selectedProject.title} app screenshot`} />
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
