import './Hero.css';
import profileImage from '../assets/180250317.jpeg';
const Hero = () => (
  <section id="home" className="hero"><div className="hero-content">
    <div className="hero-image-container"><img src={profileImage} alt="Thejani Perera" className="hero-image" /></div>
    <h1 className="hero-name">Thejani Perera</h1>
    <p className="hero-title">AI &amp; Machine Learning Researcher | University Demonstrator</p>
    <p className="hero-subtitle">MSc in Computer Science<br />Computer Vision, OCR &amp; Applied AI</p>
    <div className="hero-buttons">
      <a href="#projects" className="btn btn-primary">View Research Projects</a>
      <a href="#contact" className="btn btn-secondary">Get in Touch</a>
      <a href="https://www.researchgate.net/profile/Thejani-Perera-2" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">ResearchGate</a>
    </div>
  </div></section>
);
export default Hero;
