import SectionTitle from "../components/SectionTitle";

const coreSkills = new Set(["React", "Node.js", "Express", "MongoDB", "Java", "Python"]);

export default function Skills({ skills }) {
  return (
    <section id="skills" className="section-shell content-section" aria-labelledby="skills-title">
      <SectionTitle eyebrow="SKILLS" title="Tools I use to ship." note="Grouped by practice, with no percentages or invented proficiency scores." />
      <div id="skills-title" className="skills-grid">
        {skills.map((group) => (
          <article key={group.title} className={`skill-card accent-${group.accent}`} data-reveal>
            <header><span className="skill-icon" aria-hidden="true">{group.icon}</span><h3>{group.title}</h3></header>
            <div className="skill-tags">{group.items.map((item) => <span key={item} className={coreSkills.has(item) ? "is-core" : ""}>{item}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
