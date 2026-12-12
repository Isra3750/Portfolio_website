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

const groups = {
  'Programming': [
    { name: 'Python', icon: <SiPython /> },
    { name: 'C / C++', icon: <SiCplusplus /> },
    { name: 'SQL', icon: <FaDatabase /> },
    { name: 'HTML5', icon: <SiHtml5 /> },
    { name: 'CSS', icon: <SiCss /> },
  ],
  'Data & machine learning': [
    { name: 'Pandas', icon: <SiPandas /> },
    { name: 'NumPy', icon: <SiNumpy /> },
    { name: 'scikit-learn', icon: <SiScikitlearn /> },
    { name: 'Keras', icon: <SiKeras /> },
  ],
  'Tools & hardware': [
    { name: 'Oracle DB', icon: <GrOracle /> },
    { name: 'Docker', icon: <SiDocker /> },
    { name: 'Git', icon: <SiGit /> },
    { name: 'KiCad', icon: <SiKicad /> },
    { name: 'Arduino', icon: <SiArduino /> },
    { name: 'Circuitry', icon: <FaMicrochip /> },
  ],
};

const certifications = [
  { name: 'OCI Generative AI Professional', issuer: 'Oracle · 2024', icon: <GrOracle /> },
  { name: 'OCI Foundations Associate', issuer: 'Oracle · 2024', icon: <GrOracle /> },
  { name: 'OCI Data Management', issuer: 'Oracle', icon: <GrOracle /> },
  { name: 'Database Admin Professional', issuer: 'Oracle · 2019', icon: <GrOracle /> },
  { name: 'Machine Learning Professional', issuer: 'IBM · Coursera', icon: <SiCoursera /> },
  { name: 'Data Scientist Associate', issuer: 'DataCamp', icon: <SiDatacamp /> },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="wrap">
        <h2 className="section-title">Skills</h2>
        <div className="skills__groups">
          {Object.entries(groups).map(([group, skills]) => (
            <div key={group}>
              <h3>{group}</h3>
              <ul>
                {skills.map(skill => (
                  <li key={skill.name}>{skill.icon}{skill.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <h3 className="subheading">Certifications</h3>
        <ul className="certs">
          {certifications.map(cert => (
            <li key={cert.name}>
              {cert.icon}
              <div>{cert.name}<small>{cert.issuer}</small></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
