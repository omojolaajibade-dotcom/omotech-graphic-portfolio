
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
export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

const categoryNames = [
  "Brand & Identity",
  "Business & Editorial",
  "Marketing & Advertising",
  "Packaging & Product Design",
  "Digital & UI Design",
  "Information & Data Design",
  "Motion & Video",
];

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

      <main className="min-h-screen bg-slate-50">
        <section className="bg-blue-950 px-6 py-16 text-white md:py-24">
          <div className="mx-auto max-w-5xl">
            <a
              href="/#portfolio"
              className="mb-8 inline-block text-sm font-semibold text-amber-400 hover:text-amber-300"
            >
              ← Back to Portfolio
            </a>

            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-400">
              {category}
            </p>

            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
              {project.title}
            </h1>

            <p className="mt-6 text-sm text-slate-300">
              Project {project.n} of 20
            </p>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <div className="mx-auto max-w-5xl space-y-12">

            <article>
              <h2 className="text-2xl font-bold text-blue-950">
                The Problem
              </h2>
              <p className="mt-4 leading-8 text-slate-700">
                {project.problem}
              </p>
            </article>

            <article>
              <h2 className="text-2xl font-bold text-blue-950">
                Project Objective
              </h2>
              <p className="mt-4 leading-8 text-slate-700">
                {project.objective}
              </p>
            </article>

            <article>
              <h2 className="text-2xl font-bold text-blue-950">
                Target Audience
              </h2>
              <p className="mt-4 leading-8 text-slate-700">
                {project.audience}
              </p>
            </article>

            <article>
              <h2 className="text-2xl font-bold text-blue-950">
                Design Decision
              </h2>
              <p className="mt-4 leading-8 text-slate-700">
                {project.decision}
              </p>
            </article>

            <article>
              <h2 className="text-2xl font-bold text-blue-950">
                Project Outputs
              </h2>

              <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-slate-700">
                {project.outputs.map((output, index) => (
                  <li key={index}>{output}</li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
              <h2 className="text-2xl font-bold text-blue-950">
                Project Information
              </h2>

              <p className="mt-4 text-slate-700">
                Original document pages: {project.original_pages}
              </p>

              <p className="mt-2 text-slate-700">
                Selected pages: {project.pages.join(", ")}
              </p>

              <p className="mt-2 text-slate-700">
                Available preview files: {project.previews.length}
              </p>
            </article>

            <div className="border-t border-slate-200 pt-8">
              <a
                href="/#portfolio"
                className="inline-block rounded-full bg-blue-950 px-7 py-3 font-bold text-white transition hover:bg-blue-800"
              >
                Return to All Projects
              </a>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
      }
