import { useRef } from "react";
import Icon from "../components/Icon";

export default function Hero({ profile }) {
  const portrait = useRef(null);
  const handleMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    portrait.current?.style.setProperty("--tilt-x", `${y * -5}deg`);
    portrait.current?.style.setProperty("--tilt-y", `${x * 6}deg`);
  };

  const resetTilt = () => {
    portrait.current?.style.setProperty("--tilt-x", "0deg");
    portrait.current?.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section id="home" className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="greeting">Hi there! <span aria-hidden="true">👋</span></p>
        <h1 id="hero-title">I’m <span>J. Dharun Reddy.</span></h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-lede">{profile.headline}</p>
        <div className="social-row" aria-label="Social links">
          <a href={profile.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Icon name="github" /></a>
          <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Icon name="linkedin" /></a>
          <a href={profile.social.email} aria-label="Email J. Dharun Reddy"><Icon name="mail" /></a>
        </div>
        <div className="hero-actions">
          <a className="button button--cyan" href="#projects">View my work <Icon name="arrow" size={19} /></a>
          <a className="button" href="#contact">Get in touch</a>
          <a className="text-link" href={profile.resume} download>Download résumé <Icon name="download" size={17} /></a>
        </div>
        <div className="hand-note" aria-hidden="true">building useful things <span>↗</span></div>
      </div>

      <div className="hero-portrait-wrap" onPointerMove={handleMove} onPointerLeave={resetTilt}>
        <span className="floating-card floating-card--code" aria-hidden="true">&lt;/&gt;</span>
        <span className="floating-card floating-card--python" aria-hidden="true">
          <svg className="sticker-logo" viewBox="0 0 32 32"><path d="M16 3c-7 0-7 3-7 7v3h8v1H6c-4 0-4 10 0 10h3v-4c0-4 3-6 7-6h7V9c0-4-3-6-7-6Zm-4 4h2v2h-2V7Z"/><path d="M16 29c7 0 7-3 7-7v-3h-8v-1h11c4 0 4-10 0-10h-3v4c0 4-3 6-7 6H9v5c0 4 3 6 7 6Zm4-4h-2v-2h2v2Z"/></svg>
          <small>Python</small>
        </span>
        <span className="floating-card floating-card--node" aria-hidden="true">
          <svg className="sticker-logo sticker-logo--stack" viewBox="0 0 32 32"><path d="m16 4 12 6-12 6L4 10l12-6Z"/><path d="m5 16 11 6 11-6M5 22l11 6 11-6"/></svg>
          <small>MERN</small>
        </span>
        <span className="portrait-tape" aria-hidden="true">BUILD · LEARN</span>
        <div ref={portrait} className="portrait-frame">
          <img src={profile.portrait} width="1086" height="1448" alt="Portrait of J. Dharun Reddy wearing a black shirt" />
        </div>
        <span className="role-sticker">Full Stack Developer</span>
        <span className="opportunity-sticker">Python Developer</span>
      </div>

      <div className="hero-tech" aria-label="Core technologies">
        {profile.techRow.map((tech, index) => <span key={tech} className={`tech-chip tech-chip--${(index % 4) + 1}`}>{tech}</span>)}
      </div>
    </section>
  );
}
