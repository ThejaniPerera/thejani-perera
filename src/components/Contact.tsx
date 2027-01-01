import './Contact.css';

const Contact = () => (
  <section id="contact" className="contact section">
    <div className="container">
      <h2 className="section-title">Contact</h2>
      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-item"><span className="contact-icon">📍</span><div><h4>Location</h4><p>Sri Lanka</p></div></div>
          <div className="contact-item"><span className="contact-icon">📧</span><div><h4>Email</h4><p><a href="mailto:nawodathejani1999@gmail.com">nawodathejani1999@gmail.com</a></p></div></div>
          <div className="contact-item"><span className="contact-icon">🔗</span><div><h4>Professional Profiles</h4><div className="contact-links">
            <a href="https://www.linkedin.com/in/thejani-perera-853068226/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/ThejaniPerera" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.researchgate.net/profile/Thejani-Perera-2" target="_blank" rel="noopener noreferrer">ResearchGate</a>
          </div></div></div>
          <div className="contact-item"><span className="contact-icon">📄</span><div><h4>CV and References</h4><p>Available on request.</p></div></div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
