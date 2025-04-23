import React from 'react';
import '../styles/Hero.css';

const Hero = () => (
  <section id="home" className="hero">
    <div className="hero__avatar" />
    <h3>Hello, I&apos;m</h3>
    <h2>Isra Chokwatana</h2>
    <p>Grad Student @ XXX University</p>
    <button className="hero__btn">Enter Portfolio</button>
  </section>
);

export default Hero;