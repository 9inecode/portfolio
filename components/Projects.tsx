"use client";

import { useMemo, useState } from "react";
import { projects, type Project } from "@/lib/content";
import ProjectCover from "./ProjectCover";
import Reveal from "./Reveal";
import { ArrowUpRight, PlayIcon } from "./Icons";

const filters = ["Todos", "Videojuego", "Sistemas", "Web"] as const;

export default function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("Todos");

  const visible = useMemo<Project[]>(
    () => (active === "Todos" ? projects : projects.filter((p) => p.category === active)),
    [active]
  );

  return (
    <section className="section section-projects" id="proyectos">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow eyebrow-violet">02 — Proyectos</span>
            <h2>Cosas que ya están vivas.</h2>
            <p className="lead">
              Una muestra de lo que construyo: juegos publicados, sistemas en producción y webs
              con personalidad propia.
            </p>
          </div>
        </Reveal>

        <div className="filter-row" role="group" aria-label="Filtrar proyectos por categoría">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`chip ${active === filter ? "active" : ""}`}
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              {filter}
              <span className="chip-count">
                {filter === "Todos"
                  ? projects.length
                  : projects.filter((p) => p.category === filter).length}
              </span>
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visible.map((project, index) => (
            <article
              className="project-card"
              key={`${active}-${project.id}`}
              style={{ animationDelay: `${index * 70}ms` }}
            >
              {project.image ? (
                <div className="cover cover-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.image} alt={`Captura de ${project.title}`} loading="lazy" />
                  <span className="cover-media-badge">
                    <PlayIcon size={11} />
                    Tráiler
                  </span>
                  <span className="cover-media-play">
                    <PlayIcon size={18} />
                  </span>
                </div>
              ) : (
                <ProjectCover variant={project.cover} accent={project.accent} />
              )}
              <div className="project-body">
                <div className="project-meta">
                  <span className="project-cat">{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3>{project.title}</h3>
                {project.subtitle && <p className="project-sub">{project.subtitle}</p>}
                <p>{project.description}</p>
                <div className="project-foot">
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.href}
                    className="project-link"
                    aria-label={
                      project.image
                        ? `Ver el tráiler de ${project.title}`
                        : `Ver el proyecto ${project.title}`
                    }
                  >
                    {project.image ? "Ver tráiler" : "Ver"}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
