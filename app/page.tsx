
"use client";

import { useState } from "react";
import projectData from "../data/projects.json";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import CategoryFilter from "../components/CategoryFilter";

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

const categories = ["All Projects", ...categoryNames];

export default function HomePage() {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) =>
            categoryNames[project.cat] === activeCategory
        );

  return (
    <>
      <Header />

      <main>
        <section className="bg-blue-950 px-6 py-20 text-white md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
              Omotech Creative Portfolio
            </p>

            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
              Creative Design.
              <br />
              Strategic Visual Communication.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Explore a collection of design projects covering
              brand identity, business publications, marketing,
              packaging, digital experiences, information design
              and motion graphics.
            </p>

            <a
              href="#portfolio"
              className="mt-8 inline-block rounded-full bg-amber-400 px-7 py-3 font-bold text-blue-950 transition hover:bg-amber-300"
            >
              Explore Portfolio
            </a>
          </div>
        </section>

        <section
          id="portfolio"
          className="bg-slate-50 px-6 py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-10">
              <p className="text-sm font-bold uppercase tracking-widest text-amber-700">
                Selected Projects
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-blue-950 md:text-4xl">
                Explore the Portfolio
              </h2>

              <p className="mt-3 text-slate-600">
                Browse all 20 projects or filter by design category.
              </p>
            </div>

            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            <div className="mb-6 mt-8 flex items-center justify-between">
              <p className="font-semibold text-slate-700">
                {filteredProjects.length} Projects
              </p>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  category={categoryNames[project.cat]}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="bg-white px-6 py-16 md:py-20"
        >
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-extrabold text-blue-950">
              About the Portfolio
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              This portfolio presents practical design project
              evidence across seven creative disciplines. Each
              project provides further information about its
              objectives, audience, design decisions and outputs.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
