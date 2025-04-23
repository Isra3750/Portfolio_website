import React from 'react';
import '../styles/Navbar.css';

const navItems = ['Home','About','Skills','Projects','Timeline','Contact'];

const Navbar = () => (
  <header className="navbar">
    <h1 className="navbar__logo">Isra Chokwatana</h1>
    <nav className="navbar__nav">
      {navItems.map(item => (
        <a key={item} href={`#${item.toLowerCase()}`} className="navbar__link">
          {item}
        </a>
      ))}
    </nav>
  </header>
);

export default Navbar;