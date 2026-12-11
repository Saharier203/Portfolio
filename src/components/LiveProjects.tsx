import { liveProjects } from "../data/portfolio";
import { Arrow } from "./Shared";

export function LiveProjects() {
  return (
    <section className="section live-section" id="projects" data-reveal>
      <div className="section-header">
        <div>
          <p className="eyebrow">
            <span className="red-dash" /> Live projects
          </p>
          <h2>
            Built, deployed,
            <br />
            open in one click<span className="accent">.</span>
          </h2>
        </div>
        <p>
          Real deployments you can visit right now — a full-stack product, an AI learning platform,
          and an exam practice interface.
        </p>
      </div>
      <div className="live-list">
        {liveProjects.map((project, index) => (
          <a
            className="live-row"
            key={project.url}
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            <span className="live-index mono" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="live-body">
              <span className="live-meta">
                <span className="live-status">
                  <i /> {project.status}
                </span>
                <span className="live-context">{project.context}</span>
              </span>
              <span className="live-title">{project.title}</span>
              <span className="live-description">{project.description}</span>
              <span className="live-host mono">{project.host}</span>
            </span>
            <span className="button live-cta">
              View Project <Arrow />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
