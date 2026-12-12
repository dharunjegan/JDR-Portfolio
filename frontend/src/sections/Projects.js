import { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";

const filters = ["All Projects", "Full Stack", "Frontend", "Java", "Python", "AI/ML", "Game Development"];

export default function Projects({ projects }) {
  const [filter, setFilter] = useState("All Projects");
  const visible = useMemo(() => projects.filter((project) => project.categories.includes(filter)), [projects, filter]);

  return (
    <section id="projects" className="section-shell content-section" aria-labelledby="projects-title">
      <SectionTitle eyebrow="PROJECTS" title="Selected engineering work." note="Eleven key projects verified against their GitHub repositories and grouped by the work they demonstrate." />
      <div className="project-filter" role="group" aria-label="Filter projects">
        {filters.map((item) => <button key={item} type="button" className={filter === item ? "is-active" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <p className="filter-status" aria-live="polite">Showing {visible.length} {visible.length === 1 ? "project" : "projects"} in {filter}.</p>
      <div id="projects-title" className="projects-grid">
        {visible.length ? visible.map((project) => <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />) : <div className="empty-state">No projects match this filter yet.</div>}
      </div>
    </section>
  );
}
