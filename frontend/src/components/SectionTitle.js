export default function SectionTitle({ eyebrow, title, note }) {
  return (
    <header className="section-heading" data-reveal>
      <span className="section-label">{eyebrow}</span>
      <div>
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </header>
  );
}

