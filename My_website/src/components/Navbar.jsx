import React, { useState, useEffect } from 'react';
import '../styles/Navbar.css';
import Hamburger from './Hamburger';

const navItems = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false); // State to track if navbar is scrolled below hero
  const [activeSection, setActiveSection] = useState('home'); // State to track active section -> change text color in navbar
  const [hamburgerOpen, sethamburgerOpen] = useState(false); // State to track if hamburger menu is open

  // Add scroll event listener (change navbar base on scroll)
  useEffect(() => {
    // Update NavBar properties after hero section
    const handleScroll = () => {
      const heroHeight = document.getElementById('home')?.offsetHeight || 400;
      if (window.scrollY > heroHeight - 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Update active section -> change NavBar item color
      let currentSection = 'home'; // Default
      navItems.forEach(item => {
        const section = document.getElementById(item.toLowerCase());
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = item.toLowerCase();
          }
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Function to scroll to a specific section, with smooth scroll
  const handleScrollTo = (id) => {
    const target = document.getElementById(id);
    if (!target) return;

    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 800;
    let start = null;

    const easeInOutQuad = (t) =>
      t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const timeElapsed = timestamp - start;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = easeInOutQuad(progress);

      window.scrollTo(0, startPosition + (distance * ease));

      if (timeElapsed < duration) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  // Function to toggle hamburger menu
  const toggleHamburgerMenu = () => {
    sethamburgerOpen(!hamburgerOpen);
  };

  // Render the navbar
  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <h1 className="navbar__logo">Isra C.</h1>
      <nav className="navbar__nav">
        <div className={`navbar__full ${hamburgerOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <button
              key={item}
              className={`navbar__link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
              onClick={() => handleScrollTo(item.toLowerCase())}
            >
              {item}
            </button>
          ))}
        </div>
        <div className={`hamburger ${scrolled ? 'scrolled' : ''}`} onClick={toggleHamburgerMenu}>
          <Hamburger />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;