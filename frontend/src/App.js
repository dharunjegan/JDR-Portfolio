import { useEffect, useMemo, useState } from "react";
import Footer from "./components/Footer";
import Icon from "./components/Icon";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import useActiveSection from "./hooks/useActiveSection";
import usePortfolio from "./hooks/usePortfolio";
import useReveal from "./hooks/useReveal";
import About from "./sections/About";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Journey from "./sections/Journey";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/responsive.css";

const sectionIds = ["home", "about", "journey", "skills", "projects", "achievements", "contact"];

export default function App() {
  const { data, loading, source, error } = usePortfolio();
  const [showLoader, setShowLoader] = useState(true);
  const [theme, setTheme] = useState(() => localStorage.getItem("jdr-theme") || "light");
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const activeSection = useActiveSection(useMemo(() => sectionIds, []));

  useReveal();

  useEffect(() => {
    if (!activeSection) return;
    const nextHash = `#${activeSection}`;
    if (window.location.hash !== nextHash) window.history.replaceState(null, "", nextHash);
  }, [activeSection]);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowLoader(false), loading ? 650 : 420);
    return () => window.clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("jdr-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(window.scrollY / height, 1) : 0);
      setShowBackToTop(window.scrollY > 700);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const siteUrl = process.env.REACT_APP_SITE_URL || "https://jdr-portfolio.netlify.app";
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = `${siteUrl.replace(/\/$/, "")}/`;
  }, []);

  useEffect(() => {
    if (loading || !window.location.hash) return;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (!target) return;
    const frame = window.requestAnimationFrame(() => target.scrollIntoView());
    return () => window.cancelAnimationFrame(frame);
  }, [loading]);

  return (
    <>
      <Loader visible={showLoader} />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar activeSection={activeSection} profile={data.profile} theme={theme} onThemeToggle={() => setTheme((value) => value === "light" ? "dark" : "light")} />
      <ScrollProgress activeSection={activeSection} progress={progress} />
      {source === "fallback" && error && <div className="api-notice" role="status">{error}</div>}
      <main id="main-content">
        <Hero profile={data.profile} />
        <div className="wave-divider" aria-hidden="true" />
        <About profile={data.profile} />
        <Journey experience={data.experience} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        <Achievements achievements={data.achievements} />
        <Contact profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
      <button className={`back-to-top ${showBackToTop ? "is-visible" : ""}`} type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><Icon name="up" /></button>
    </>
  );
}
