import Icon from "./Icon";

export default function ProjectCard({ project, index }) {
  return (
    <article className={`project-card project-card--${(index % 4) + 1}`}>
      <div className="project-visual">
        {project.image ? (
          <img src={project.image} width="1600" height="1000" loading="lazy" decoding="async" alt={project.imageAlt} />
        ) : (
          <div className="project-visual-placeholder" role="img" aria-label={project.imageAlt}>
            <strong>{project.title}</strong>
            <small>{project.technologies.slice(0, 3).join(" · ")}</small>
          </div>
        )}
        <span className="visual-type">Key project</span>
        <span className="project-status">{project.status}</span>
      </div>
      <div className="project-content">
        <h3>{project.title}</h3>
        <p className="project-problem">{project.problem}</p>
        <p>{project.summary}</p>
        <ul className="project-features">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <div className="tech-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-actions">
          <a className="button button--small" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Icon name="github" size={19} /> Source</a>
          {project.liveUrl && <a className="button button--small button--yellow" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <Icon name="external" size={17} /></a>}
        </div>
      </div>
    </article>
  );
}
