import React from 'react';
import '../styles/Skills.css';
import {
  SiPython,
  SiCplusplus,
  SiHtml5,
  SiCss,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiKeras,
  SiDocker,
  SiGit,
  SiKicad,
  SiArduino,
  SiCoursera,
  SiDatacamp,
} from 'react-icons/si';
import { FaDatabase, FaMicrochip } from 'react-icons/fa';
import { GrOracle } from 'react-icons/gr';

const skills = [
  { name: 'Python', icon: <SiPython /> },
  { name: 'C / C++', icon: <SiCplusplus /> },
  { name: 'SQL', icon: <FaDatabase /> },
  { name: 'HTML5', icon: <SiHtml5 /> },
  { name: 'CSS', icon: <SiCss /> },
  { name: 'Pandas', icon: <SiPandas /> },
  { name: 'NumPy', icon: <SiNumpy /> },
  { name: 'scikit-learn', icon: <SiScikitlearn /> },
  { name: 'Keras', icon: <SiKeras /> },
  { name: 'Oracle DB', icon: <GrOracle /> },
  { name: 'Docker', icon: <SiDocker /> },
  { name: 'Git', icon: <SiGit /> },
  { name: 'KiCad', icon: <SiKicad /> },
  { name: 'Arduino', icon: <SiArduino /> },
  { name: 'Circuitry', icon: <FaMicrochip /> },
];

const certifications = [
  { name: 'OCI Generative AI Professional', issuer: 'Oracle · 2024', icon: <GrOracle /> },
  { name: 'OCI Foundations Associate', issuer: 'Oracle · 2024', icon: <GrOracle /> },
  { name: 'OCI Data Management', issuer: 'Oracle', icon: <GrOracle /> },
  { name: 'Database Admin Professional', issuer: 'Oracle · 2019', icon: <GrOracle /> },
  { name: 'Machine Learning Professional', issuer: 'IBM · Coursera', icon: <SiCoursera /> },
  { name: 'Data Scientist Associate', issuer: 'DataCamp', icon: <SiDatacamp /> },
];

const Skills = () => (
  <section id="skills" className="skills">
    <h2 className="skills__title">Skills</h2>
    <p className="skills__subtitle">
      Some tools and technologies I've used in the past.
    </p>

    <div className="skills__tiles">
      {skills.map((skill) => (
        <div className="skills__tile" key={skill.name}>
          <span className="skills__tile-icon">{skill.icon}</span>
          <span className="skills__tile-name">{skill.name}</span>
        </div>
      ))}
    </div>

    <h3 className="skills__certs-heading">Certifications</h3>
    <div className="skills__certs">
      {certifications.map((cert) => (
        <div className="skills__cert" key={cert.name}>
          <span className="skills__cert-icon">{cert.icon}</span>
          <span className="skills__cert-name">{cert.name}</span>
          <span className="skills__cert-issuer">{cert.issuer}</span>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
