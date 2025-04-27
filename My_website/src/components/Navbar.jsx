import React from 'react';
import '../styles/Navbar.css';

const navItems = ['Home','About','Experience','Skills','Projects','Contact'];

const Navbar = () => {
  // Function to handle smooth scrolling
  const handleScroll = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
  
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 800; // scroll duration in ms
    let start = null;
  
    const easeInOutQuad = (t) => t < 0.5 
      ? 2 * t * t 
      : -1 + (4 - 2 * t) * t; // easing function
  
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

  // Render the navbar
  return (
    <header className="navbar">
      <h1 className="navbar__logo">Isra Chokwatana</h1>
      <nav className="navbar__nav">
        {navItems.map((item) => (
          <button
            key={item}
            className="navbar__link"
            onClick={() => handleScroll(item.toLowerCase())}
          >
            {item}
          </button>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;