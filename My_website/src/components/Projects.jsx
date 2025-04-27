import React from 'react';
import '../styles/Projects.css';

const Projects = () => (
  <section id="projects" className="projects">
    <h2 className="projects__title">Projects</h2>
    <div className="projects__grid">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="projects__item" />
      ))}
    </div>
  </section>
);

export default Projects;