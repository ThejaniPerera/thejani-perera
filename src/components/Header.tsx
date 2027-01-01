import { useEffect, useState } from 'react';
import './Header.css';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Research & Projects' },
  { id: 'publications', label: 'Publications' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const Header = () => {
  const [activeSection, setActiveSection] = useState('home');
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    const update = () => {
      const offset = (document.querySelector('header')?.getBoundingClientRect().height ?? 70) + 45;
      let active = 'home';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) active = section.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) active = 'contact';
      setActiveSection(active);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className="header">
      <nav className="nav" aria-label="Portfolio navigation">
        <div className="nav-brand"><h2>Thejani Perera</h2></div>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}><a href={'#' + item.id} className={activeSection === item.id ? 'active' : ''} aria-current={activeSection === item.id ? 'location' : undefined}>{item.label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
export default Header;
