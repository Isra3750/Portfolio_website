import React, { useEffect } from 'react';
import '../styles/Hero.css';
import profileImg from '../Assets/profile2.jpg';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { FiChevronDown } from 'react-icons/fi';

const Hero = () => {
  // Add parallax effect
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.pageYOffset;
      const hero = document.querySelector('.hero');
      if (hero) {
        hero.style.backgroundPosition = `center ${offset * 0.2}px`;
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Scroll to portfolio section
  const handleScrollToPortfolio = () => {
    const portfolioSection = document.getElementById('about');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth'});
    }
  };

  // Render the hero section
  return (
    <section id="home" className="hero">
      <div className="hero__content">
        <img src={profileImg} className="hero__avatar" alt="Profile" />
        <div className="hero__text">
          <h1>Isra Chokwatana</h1>
          <p className="hero__subtitle">
            Graduate Student @ <span>Northeastern University</span>
          </p>
        </div>
        <div className="hero__socials">
          <a
            className="hero__social"
            href="https://www.linkedin.com/in/israchokwatana/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            className="hero__social"
            href="https://github.com/Isra3750"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </div>
        <button
          className="hero__scroll"
          onClick={handleScrollToPortfolio}
          aria-label="Scroll to portfolio"
        >
          <FiChevronDown />
        </button>
      </div>
    </section>
  );
};

export default Hero;