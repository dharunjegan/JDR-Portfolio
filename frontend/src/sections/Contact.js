import ContactForm from "../components/ContactForm";
import Icon from "../components/Icon";
import SectionTitle from "../components/SectionTitle";

export default function Contact({ profile }) {
  return (
    <section id="contact" className="section-shell content-section" aria-labelledby="contact-title">
      <SectionTitle eyebrow="CONTACT" title="Let’s build something useful." note="For internship opportunities, engineering conversations and practical project work." />
      <div className="contact-grid" id="contact-title">
        <div className="contact-panel" data-reveal>
          <p className="contact-kicker">Current interests</p>
          <h3>SDE · Full Stack · AI/ML Jobs &amp; Internships</h3>
          <p>I’m available for roles where I can learn quickly, contribute to real product work and take ownership of implementation details.</p>
          <div className="contact-links">
            <a href={profile.social.email}><Icon name="mail" /> <span><small>Email</small>{profile.email}</span></a>
            <a href={profile.social.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> <span><small>GitHub</small>@dharunjegan</span></a>
            <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> <span><small>LinkedIn</small>J. Dharun Reddy</span></a>
          </div>
          <p className="contact-location">Based in {profile.location}</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
