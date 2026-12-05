
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import projectData from "../../../data/projects.json";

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

const projects = projectData as Project[];

const categoryNames = [
  "Brand & Identity",
  "Business & Editorial",
  "Marketing & Advertising",
  "Packaging & Product Design",
  "Digital & UI Design",
  "Information & Data Design",
  "Motion & Video",
];

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const category = categoryNames[project.cat];
  const projectNumber = String(project.n).padStart(2, "0");

  return (
    <>
      <Header />

      <main className="case">
        <div className="wrap">

          <p className="crumb">
            <a href="/#portfolio">Portfolio</a>
            <span> / </span>
            {category}
          </p>

          <section className="case-hero">
            <div className="case-intro">
              <p className="eyebrow">
                Project Portfolio · Project {projectNumber} of 20
              </p>

              <p className="case-category">{category}</p>

              <h1>{project.title}</h1>

              <p className="case-description">
                {project.problem}
              </p>

              <a href="#project-details" className="btn main">
                Explore Case Study
              </a>
            </div>

            <div className="case-cover">
              <span>OMOTECH / CREATIVE PORTFOLIO</span>

              <div className="case-cover-mark" aria-hidden="true">
                {project.title.charAt(0)}
              </div>

              <div className="case-cover-bottom">
                <span>PROJECT {projectNumber}</span>
                <span>PROJECT PORTFOLIO</span>
              </div>
            </div>
          </section>

          <section
            id="project-details"
            className="case-grid"
          >
            <article className="panel">
              <p className="eyebrow">01 / The Brief</p>
              <h2>Project Overview</h2>

              <h3>Business Problem</h3>
              <p>{project.problem}</p>

              <h3>Project Objective</h3>
              <p>{project.objective}</p>

              <h3>Target Audience</h3>
              <p>{project.audience}</p>
            </article>

            <aside className="panel">
              <p className="eyebrow">02 / The Execution</p>
              <h2>Design Approach</h2>

              <p>{project.decision}</p>

              <h3>Project Deliverables</h3>
              <ul>
                {project.outputs.map((output, index) => (
                  <li key={index}>{output}</li>
                ))}
              </ul>
            </aside>
          </section>

          <section className="project-gallery">
            <p className="eyebrow">03 / Selected Visuals</p>
            <h2>Project Gallery</h2>

            <div className="gallery-grid">
              {project.previews.map((preview, index) => (
                <a
                  key={`${preview}-${index}`}
                  href={`/projects/${preview}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gallery-item"
                >
                  <img
                    src={`/projects/${preview}`}
                    alt={`${project.title} — design preview ${index + 1}`}
                    loading="lazy"
                  />
                  <span>
                    VIEW DESIGN {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section className="case-facts">
            <div>
              <span>PROJECT NUMBER</span>
              <strong>{projectNumber} / 20</strong>
            </div>

            <div>
              <span>DESIGN CATEGORY</span>
              <strong>{category}</strong>
            </div>

            <div>
              <span>ORIGINAL DOCUMENT</span>
              <strong>{project.original_pages} pages</strong>
            </div>

            <div>
              <span>SELECTED PAGES</span>
              <strong>
                {project.pages.length > 0
                  ? project.pages.join(", ")
                  : "Not specified"}
              </strong>
            </div>
          </section>

          <div className="browse">
            <a href="/#portfolio">
              ← Back to all projects
            </a>

            <span>
              Project {projectNumber} / 20
            </span>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
