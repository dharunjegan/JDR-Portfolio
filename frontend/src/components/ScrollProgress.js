const checkpoints = [
  ["home", "Home"], ["about", "About"], ["journey", "Journey"], ["skills", "Skills"], ["projects", "Projects"], ["contact", "Contact"]
];

export default function ScrollProgress({ activeSection, progress }) {
  return (
    <>
      <div className="top-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
      <nav className="checkpoint-nav" aria-label="Page checkpoints">
        <span className="checkpoint-line" aria-hidden="true"><i style={{ height: `${progress * 100}%` }} /></span>
        {checkpoints.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={activeSection === id ? "is-active" : ""} aria-label={`Go to ${label}`}>
            <span aria-hidden="true" /><em>{label}</em>
          </a>
        ))}
      </nav>
    </>
  );
}

