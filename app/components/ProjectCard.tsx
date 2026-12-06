
type Project = {
  n: number;
  slug: string;
  title: string;
  cat: number;
  pages: number[];
  problem: string;
  objective: string;
  audience: string;
  decision: string;
  outputs: string[];
  original_pages: number;
  previews: string[];
};

type ProjectCardProps = {
  project: Project;
  category: string;
};

export default function ProjectCard({
  project,
  category,
}: ProjectCardProps) {
  const projectNumber = String(project.n).padStart(2, "0");

  const preview = project.previews[0];

  return (
    <article className="card">
      <a href={`/projects/${project.slug}`}>
        <div className="project-artwork">
          {preview ? (
            <img
              src={`/projects/${preview}`}
              alt={`${project.title} — project artwork`}
              loading="lazy"
            />
          ) : (
            <div className="artwork-placeholder">
              <span>OMOTECH</span>
              <strong>{projectNumber}</strong>
              <span>CREATIVE PORTFOLIO</span>
            </div>
          )}

          <div className="artwork-overlay">
            <span>PROJECT {projectNumber}</span>
            <span>VIEW PROJECT →</span>
          </div>
        </div>

        <div className="card-inner">
          <p className="eyebrow">{category}</p>

          <h3>{project.title}</h3>

          <p>{project.problem}</p>

          <span className="card-link">
            Explore Case Study →
          </span>
        </div>
      </a>
    </article>
  );
}
