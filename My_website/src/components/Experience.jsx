import React from 'react';
import '../styles/Experience.css';
import Img1 from '../Assets/Logo_VSTECS.jpg';
import Img2 from '../Assets/Logo_ENTEGRIS.svg';
import Img3 from '../Assets/Logo_SPC.png';

const Experience = () => (
  <section id="experience" className="experience">
    <h2 className="experience__title">Professional Experiences</h2>
    <div className="experience__items">
      <div className="experience__item1">
        <img src={Img1} className="item1"/>
        <div className="item1_text">
          <h3>VST ECS</h3>
          <p>2024 - 2025</p>
          <p>As a Pre-Sales Engineer, I provided technical expertise on Oracle technologies, 
            automated the TOR process with Python and Flask, built GenAI demos 
            using Oracle Database 23ai and APEX, and earned Oracle DBA and cloud certifications.</p>
        </div>
      </div>
      <div className="experience__item2">
        <img src={Img2} className="item2"/>
        <div className="item2_text">
          <h3>Entegris</h3>
          <p>2023</p>
          <p>As an NPI Engineer Co-op, 
            I helped reduce AIBT profiler testing time by 97%, set up automation systems like an epoxy dispensing robot, 
            and supported dielectric materials testing initiatives.</p>
        </div>
      </div>
      <div className="experience__item3">
        <img src={Img3} className="item3"/>
        <div className="item3_text">
          <h3>Sahapat (SPC)</h3>
          <p>2019</p>
          <p>As a Data Analysis Intern, I applied machine learning techniques to sales data, 
            uncovering customer insights and purchasing trends to support business analysis.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;