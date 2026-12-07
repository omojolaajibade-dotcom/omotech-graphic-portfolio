type Project = {
  n: number; slug: string; title: string; cat: number; pages: number[];
  problem: string; objective: string; audience: string; decision: string;
  outputs: string[]; original_pages: number; previews: string[];
};
type ProjectCardProps = { project: Project; category: string };

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function ProjectCard({ project, category }: ProjectCardProps) {
  const projectNumber = String(project.n).padStart(2, "0");
  const preview = project.previews[0];
  return (
    <article className="premium-card">
      <a href={`${basePath}/projects/${project.slug}/`} aria-label={`View ${project.title}`}>
        <div className="project-artwork">
          {preview ? (
            <img src={`${basePath}/projects/${preview}`} alt={`${project.title} — design preview`} loading="lazy" />
          ) : (
            <div className="artwork-placeholder">
              <span>OMOTECH</span><strong>{projectNumber}</strong><span>CREATIVE PORTFOLIO</span>
            </div>
          )}
          <span className="artwork-overlay"><span>PROJECT {projectNumber}</span><span>VIEW PROJECT ↗</span></span>
        </div>
        <div className="card-inner">
          <p className="eyebrow">{category}</p>
          <h3>{project.title}</h3>
        </div>
      </a>
    </article>
  );
}
