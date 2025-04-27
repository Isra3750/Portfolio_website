import React from 'react';
import '../styles/About.css';
import profileImg from '../Assets/sitting.jpg';

const About = () => (
  <section id="about" className="about">
    <h2 className="about__title">Hi, I'm Isra</h2>
    <div className="about__content">
      <div className='about_left'>
        <p className="about__text">
        &nbsp;&nbsp;&nbsp;&nbsp;I'm an Electrical and Computer Engineering graduate from the University of Massachusetts Lowell
        with experience across data analysis, product development, and pre-sales cabalities.
        I'm passionate about AI, robotics, and building hands-on technical solutions that bridge software and hardware.
        <br />
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;I'm currently preparing to begin my studies in Electrical and Computer Engineering at Northeastern University.
        </p>
        <div className="about__info-boxes">
          <div className="about__info-box">
            <h3>Education</h3>
            <p>Master of Science (M.S.) in Electrical and Computer Engineering (ECE)</p>
            <p>Bachelor of Science (B.S.) in Electrical and Computer Engineering (ECE)</p>
          </div>
          <div className="about__info-box">
            <h3>Years of Experience</h3>
            <p>1+ Years</p>
          </div>
        </div>
      </div>
      <img src = {profileImg} className="about__avatar" />
    </div>
  </section>
);

export default About;