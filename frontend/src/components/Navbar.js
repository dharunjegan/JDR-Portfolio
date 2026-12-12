import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

const links = [
  ["home", "Home"], ["about", "About"], ["journey", "Journey"], ["skills", "Skills"],
  ["projects", "Projects"], ["achievements", "Achievements"], ["contact", "Contact"]
];

export default function Navbar({ activeSection, profile, theme, onThemeToggle }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-nav-wrap">
      <nav className="site-nav" aria-label="Primary navigation">
        <a className="brand-mark" href="#home" aria-label="JDR home" onClick={close}>JDR</a>
        <button ref={menuButton} className="icon-button menu-button" type="button" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((value) => !value)}>
          <span className="sr-only">{open ? "Close navigation" : "Open navigation"}</span>
          <Icon name={open ? "close" : "menu"} />
        </button>
        <div id="nav-links" className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? "is-active" : ""} aria-current={activeSection === id ? "page" : undefined} onClick={close}>{label}</a>
          ))}
          <a className="nav-resume" href={profile.resume} download>Résumé <Icon name="download" size={17} /></a>
          <button className="icon-button theme-button" type="button" onClick={onThemeToggle} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
            <Icon name={theme === "light" ? "moon" : "sun"} />
          </button>
        </div>
      </nav>
    </header>
  );
}
