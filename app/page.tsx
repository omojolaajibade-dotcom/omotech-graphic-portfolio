
"use client";

import { useState } from "react";
import projectData from "../data/projects.json";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProjectCard from "./components/ProjectCard";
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
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">Omotech Creative Portfolio</p>

              <h1>
                Creative Design.
                <br />
                Strategic Visual Communication.
              </h1>

              <p>
                Explore a collection of practical design projects
                across brand identity, business publications,
                marketing, packaging, digital experiences,
                information design and motion graphics.
              </p>

              <a href="#portfolio" className="btn main">
                Explore Portfolio
              </a>
            </div>

            <div>
              <h2>Design with purpose.</h2>
              <p>
                Building clear, consistent and meaningful visual
                experiences for businesses and organisations.
              </p>
            </div>
          </div>
        </section>

        <section id="portfolio" className="gallery">
          <div className="wrap">
            <div className="gallery-head">
              <div>
                <p className="eyebrow">Selected Projects</p>
                <h2>Explore the Portfolio</h2>
                <p>
                  Browse all 20 projects or filter by design category.
                </p>
              </div>
            </div>

            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            <p className="result">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>

            <div className="grid">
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

        <section id="about" className="gallery">
          <div className="wrap">
            <p className="eyebrow">About</p>
            <h2>About the Portfolio</h2>
            <p>
              This portfolio brings together selected design work
              across seven creative disciplines. Each project
              showcases its objectives, target audience, creative
              direction, design decisions and final outputs.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
