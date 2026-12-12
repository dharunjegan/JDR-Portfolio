import SectionTitle from "../components/SectionTitle";

export default function Achievements({ achievements }) {
  return (
    <section id="achievements" className="section-shell content-section" aria-labelledby="achievements-title">
      <SectionTitle eyebrow="ACHIEVEMENTS" title="Credentials with signal." note="A focused selection from coursework, cloud learning and competitive work." />
      <div id="achievements-title" className="achievement-grid">
        {achievements.map((item, index) => (
          <article key={item.title} className={`achievement-card accent-${item.accent}`} data-reveal>
            <span className="achievement-index">{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3><p>{item.issuer}</p><small>{item.detail}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

