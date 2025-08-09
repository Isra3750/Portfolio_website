import React from 'react';
import '../styles/Projects.css';

const Projects = () => (
  <section id="projects" className="projects">
    <h2 className="projects__title">Projects</h2>
    <div className="projects__grid">
      <div className='projects__item'>
        <p>Personal Project</p>
        <p>TOR automation project</p>
        <p>My First Personal Project</p>
        <p>Python</p>
      </div>
      <div className='projects__item'>
        Wind Turbine System
      </div>
      <div className='projects__item'>
        RDT Protocol Implementation over UDP
      </div>
      <div className='projects__item'>
        Game Control via Joystick and Gyroscope
      </div>
      <div className='projects__item'>
        Reflex Tester Circuit
      </div>
      <div className='projects__item'>
        Electronic Candle Circuit
      </div>
    </div>
  </section>
);

export default Projects;