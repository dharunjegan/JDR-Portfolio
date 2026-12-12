export default function Footer({ profile }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div><strong>{profile.initials}</strong><span>Full Stack Developer</span></div>
        <nav aria-label="Footer navigation">
          <a href="#home">Home</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav>
        <p>© {new Date().getFullYear()} J. Dharun Reddy</p>
      </div>
    </footer>
  );
}
