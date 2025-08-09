import React, { useEffect } from 'react';
import '../styles/Hero.css';
import profileImg from '../Assets/profile2.jpg';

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
        <button className="hero__btn" onClick={handleScrollToPortfolio}>Enter Portfolio</button>
      </div>
    </section>
  );
};

export default Hero;