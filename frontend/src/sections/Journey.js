import SectionTitle from "../components/SectionTitle";

function JourneyMap() {
  const stops = [[105, 353, "LEARN"], [230, 265, "BUILD"], [365, 176, "CREATE"], [495, 242, "SHIP"], [600, 371, "GROW"]];

  return (
    <div className="journey-map" aria-label="Illustrated route through training, internships and projects">
      <svg viewBox="0 0 700 520" role="img" aria-labelledby="journey-map-title journey-map-desc">
        <title id="journey-map-title">JDR development journey</title>
        <desc id="journey-map-desc">An abstract route connecting training, internships and current project work.</desc>
        <path className="map-land" d="M64 83 170 54l60 47 96-31 80 46 97-27 96 80-31 70 45 78-70 75-113-23-82 72-86-41-94 22-58-69 34-80-73-65Z" />
        <path className="map-route" d="M116 353c65-90 115-14 164-105s117-124 180-61 47 138 125 184" />
        <circle className="map-traveler" r="12" aria-hidden="true">
          <animateMotion dur="6s" repeatCount="indefinite" path="M116 353c65-90 115-14 164-105s117-124 180-61 47 138 125 184" />
        </circle>
        {stops.map(([x, y, label], index) => (
          <g key={label} className={`map-stop map-stop--${index + 1}`} transform={`translate(${x} ${y})`}>
            <circle r="19" /><circle r="7" /><text x="0" y="-30" textAnchor="middle">{label}</text>
          </g>
        ))}
        <g className="map-compass" transform="translate(90 90)"><circle r="28"/><path d="m-9 11 8-23 10 24-10-5Z"/></g>
      </svg>
      <span className="map-note" aria-hidden="true">learn → build → refine</span>
    </div>
  );
}

export default function Journey({ experience }) {
  const monthRank = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
  const orderedExperience = [...experience].sort((a, b) => {
    const aMatch = a.date.match(/([A-Z][a-z]{2})\s+(\d{4})/);
    const bMatch = b.date.match(/([A-Z][a-z]{2})\s+(\d{4})/);
    const aValue = aMatch ? Number(aMatch[2]) * 12 + monthRank[aMatch[1]] : 0;
    const bValue = bMatch ? Number(bMatch[2]) * 12 + monthRank[bMatch[1]] : 0;
    return bValue - aValue;
  });

  return (
    <section id="journey" className="section-shell content-section" aria-labelledby="journey-title">
      <SectionTitle eyebrow="JOURNEY" title="A track record of building." note="Internships and training that shaped how I design, build and deliver software." />
      <div className="journey-board" data-reveal>
        <div className="journey-timeline-panel" id="journey-title">
          <h2 className="journey-panel-title">Journey Timeline</h2>
          <div className="timeline">
            {orderedExperience.map((item) => (
              <article className="timeline-item" key={`${item.organisation}-${item.date}`}>
                <span className="timeline-marker" aria-hidden="true" />
                <h3>{item.role} <span>@ {item.organisation}</span></h3>
                <p className="timeline-date">{item.date}</p>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
        <JourneyMap />
      </div>
    </section>
  );
}
