import SectionTitle from "../components/SectionTitle";

export default function About({ profile }) {
  return (
    <section id="about" className="section-shell content-section" aria-labelledby="about-title">
      <SectionTitle eyebrow="ABOUT" title="Code with context." note="A practical builder with equal respect for interface detail and backend behaviour." />
      <div className="about-grid">
        <article className="paper-card about-copy" data-reveal>
          <h3 id="about-title" className="sr-only">About J. Dharun Reddy</h3>
          <p>I’m a <mark className="highlight-yellow">Computer Science and Engineering student</mark> who builds full-stack products around real workflows: reporting public issues, assessing résumés, organising work and understanding system data.</p>
          <p>My strongest work combines <mark className="highlight-cyan">React, Node.js and Express.js</mark> with dependable APIs, clear state models and thoughtful validation. I also build with <mark className="highlight-mint">Java and Python</mark> when the problem calls for desktop, data or machine-learning tools.</p>
          <p>I’m looking for internship work where I can contribute to <mark className="highlight-pink">useful software, careful engineering and measurable learning</mark>.</p>
          <div className="about-note" aria-hidden="true">curious by default →</div>
        </article>
        <dl className="facts-card" data-reveal>
          <div><dt>Name</dt><dd>{profile.name}</dd></div>
          <div><dt>Degree</dt><dd>{profile.degree}</dd></div>
          <div><dt>College</dt><dd>{profile.college}</dd></div>
          <div><dt>Location</dt><dd>{profile.location}</dd></div>
          <div><dt>Email</dt><dd><a href={profile.social.email}>{profile.email}</a></dd></div>
          <div><dt>Availability</dt><dd>{profile.availability}</dd></div>
        </dl>
      </div>
    </section>
  );
}
