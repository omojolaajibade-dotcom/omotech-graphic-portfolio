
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

  return (
    <>
      <Header />

      <main className="case">
        <div className="wrap">
          <p className="crumb">
            <a href="/#portfolio">Portfolio</a> / {category}
          </p>

          <div className="case-head">
            <p className="eyebrow">
              Project {project.n} of 20 · {category}
            </p>

            <h1>{project.title}</h1>

            <p>{project.problem}</p>
          </div>

          <div className="case-grid">
            <section className="panel">
              <h2>Project Overview</h2>

              <h3>Project Objective</h3>
              <p>{project.objective}</p>

              <h3>Target Audience</h3>
              <p>{project.audience}</p>

              <h3>Design Decision</h3>
              <p>{project.decision}</p>
            </section>

            <aside className="panel">
              <h2>Project Outputs</h2>
              <ul>
                {project.outputs.map((output, index) => (
                  <li key={index}>{output}</li>
                ))}
              </ul>

              <h3>Project Information</h3>
              <p>
                Original document pages: {project.original_pages}
              </p>
              <p>
                Selected pages: {project.pages.join(", ")}
              </p>
              <p>
                Preview files listed: {project.previews.length}
              </p>
            </aside>
          </div>

          <div className="browse">
            <a href="/#portfolio">← Back to all projects</a>
            <span>Project {project.n} / 20</span>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
