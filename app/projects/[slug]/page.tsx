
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

          <section className="gallery-heading">
            <p className="eyebrow">
              PROJECT {projectNumber} OF 20 · {category.toUpperCase()}
            </p>

            <h1>{project.title}</h1>
          </section>

          <section className="project-gallery">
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
                    alt={`${project.title} — design ${index + 1}`}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </a>
              ))}
            </div>
          </section>

          <section className="case-facts">
            <div>
              <span>PROJECT</span>
              <strong>{projectNumber} / 20</strong>
            </div>

            <div>
              <span>CATEGORY</span>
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
