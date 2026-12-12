import '../styles/About.css';
import neuLogo from '../Assets/Northeastern_logo.png';
import umlLogo from '../Assets/Umass_lowell_logo.png';

const education = [
  {
    school: 'Northeastern University',
    degree: 'M.S. Electrical & Computer Engineering',
    meta: 'Boston, MA · Dec 2026 · GPA 4.00',
    logo: neuLogo,
  },
  {
    school: 'University of Massachusetts Lowell',
    degree: 'B.S. Electrical & Computer Engineering',
    meta: 'Lowell, MA · Feb 2024 · GPA 3.88 · Summa Cum Laude',
    logo: umlLogo,
  },
];

export default function About() {
  return (
    <section id="about" className="section wrap about">
      <h2 className="section-title">About me</h2>
      <p className="about__intro">
        Hi, I’m Isra.<br />
        I like building things that bring <span>software and hardware</span> together.
      </p>
      <p className="about__bio">
        I’m from Bangkok and now based in Boston. I’m pursuing my master’s at Northeastern and enjoy exploring AI, robotics and circuits.
      </p>
      <h3 className="subheading">Education</h3>
      {education.map(item => (
        <div className="education" key={item.school}>
          <img src={item.logo} loading="lazy" alt="" />
          <div>
            <h4>{item.school}</h4>
            <p>{item.degree}</p>
            <p>{item.meta}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
