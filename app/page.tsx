"use client";
import { useState } from "react";
import projectData from "../data/projects.json";
import Header from "../components/Header";
import FeaturedVtu from "./omotech-vtu/FeaturedVtu";
import Footer from "../components/Footer";
import ProjectCard from "./components/ProjectCard";
import CategoryFilter from "../components/CategoryFilter";
type Project = {
  n: number; slug: string; title: string; cat: number; pages: number[];
  problem: string; objective: string; audience: string; decision: string;
  outputs: string[]; original_pages: number; previews: string[];
};
const projects = projectData as Project[];
const basePath = "/portfolio";
const categoryNames = [
  "Brand & Identity", "Business & Editorial", "Marketing & Advertising",
  "Packaging & Product Design", "Digital & UI Design",
  "Information & Data Design", "Motion & Video",
];
const categories = ["All Work", ...categoryNames];
export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All Work");
  const filteredProjects = activeCategory === "All Work" ? projects :
    projects.filter((project) => categoryNames[project.cat] === activeCategory);
  return (
    <>
      <Header />
      <main>
        <section className="premium-hero">
          <div className="wrap premium-hero-grid">
            <div className="premium-hero-copy">
              <p className="eyebrow">OMOTECH · CREATIVE PORTFOLIO</p>
              <h1>Visuals that make brands <em>memorable.</em></h1>
              <p className="hero-specialties">Branding · Campaigns · Editorial · Digital · Motion</p>
              <div className="hero-actions">
                <a href="#portfolio" className="btn">Explore selected work</a>
                <a href="#contact" className="text-link">Start a project ↗</a>
              </div>
              <span className="hero-index">INDEPENDENT CREATIVE DESIGN · NIGERIA / WORLDWIDE</span>
            </div>
            <a className="hero-art" href={`${basePath}/projects/primehaven-campaign/`} aria-label="View Primehaven property campaign">
              <img src={`${basePath}/projects/file_00000000c72882439373e96ab4a1f416.png`} alt="Primehaven property campaign design" fetchPriority="high" />
              <span>SELECTED CREATIVE WORK <b>↗</b></span>
            </a>
          </div>
        </section>
        <FeaturedVtu />
        <section id="portfolio" className="premium-gallery">
          <div className="wrap">
            <div className="premium-section-head">
              <div><p className="eyebrow">THE COLLECTION · 01—20</p><h2>Selected work<span>.</span></h2></div>
              <p className="section-note">A considered mix of identities, campaigns and visual experiences.</p>
            </div>
            <CategoryFilter categories={categories} activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
            <p className="result" aria-live="polite">{filteredProjects.length} projects</p>
            <div className="premium-project-grid">
              {filteredProjects.map((project) => <ProjectCard key={project.slug} project={project} category={categoryNames[project.cat]} />)}
            </div>
          </div>
        </section>
        <section className="premium-contact-band">
          <div className="wrap premium-contact-inner">
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>Let’s create something<br /><em>worth remembering.</em></h2>
            <a className="btn gold-button" href="#contact">Get in touch ↗</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
