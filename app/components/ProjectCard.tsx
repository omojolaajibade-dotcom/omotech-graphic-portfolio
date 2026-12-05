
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
  const initial = project.title.charAt(0);

  return (
    <article className="card">
      <a href={`/projects/${project.slug}`}>
        <div
          className="project-artwork"
          data-category={project.cat}
        >
          <div className="artwork-top">
            <span>OMOTECH / CREATIVE PORTFOLIO</span>
            <span>NO. {projectNumber}</span>
          </div>

          <div className="artwork-mark" aria-hidden="true">
            {initial}
          </div>

          <div className="artwork-bottom">
            <span>INDEPENDENT PROJECT</span>
            <span>{category}</span>
          </div>
        </div>

        <div className="card-inner">
          <p className="eyebrow">{category}</p>
          <h3>{project.title}</h3>
          <p>{project.problem}</p>
          <span className="card-link">
            View Project →
          </span>
        </div>
      </a>
    </article>
  );
}
