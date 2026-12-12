import { useEffect, useState } from "react";

export default function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    return sectionIds.includes(hash) ? hash : sectionIds[0];
  });

  useEffect(() => {
    let frame;
    const update = () => {
      frame = undefined;
      const anchor = window.innerHeight * 0.34;
      const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
      const current = sections.reduce((selected, section) => {
        return section.getBoundingClientRect().top <= anchor ? section : selected;
      }, sections[0]);
      if (current) setActiveSection(current.id);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sectionIds]);

  return activeSection;
}
