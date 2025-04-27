import React from 'react';
import '../styles/Experience.css';

const Experience = () => (
  <section id="experience" className="experience">
    <h2 className="experience__title">Experience</h2>
    <div className="experience__grid">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="experience__item" />
      ))}
    </div>
  </section>
);

export default Experience;