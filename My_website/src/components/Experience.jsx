import React from 'react';
import '../styles/Experience.css';
import Img1 from '../Assets/Logo_VSTECS.jpg';
import Img2 from '../Assets/Logo_ENTEGRIS.svg';
import Img3 from '../Assets/Logo_SPC.png';
import ImgTU from '../Assets/Logo_Thammasat_university.svg';

const experiences = [
  {
    role: 'Research Volunteer',
    company: 'Thammasat University · AI Lab',
    date: '2025',
    logo: ImgTU,
    description:
      'Benchmarked eight time-series forecasting models on the S&P 500, cutting error up to 40% versus a linear baseline.',
  },
  {
    role: 'Pre-Sales Engineer',
    company: 'VST ECS',
    date: '2024 – 2025',
    logo: Img1,
    description:
      'Advised on Oracle technologies and built a Python tool that help generates TOR documents with semantic search.',
  },
  {
    role: 'NPI Engineer Co-op',
    company: 'Entegris',
    date: '2023',
    logo: Img2,
    description:
      'Involved in the development of an automated test fixtures and various projects, cutting board electrical test time by up to 97%.',
  },
  {
    role: 'Data Analysis Intern',
    company: 'SPC Sahapat',
    date: '2019',
    logo: Img3,
    description:
      'Applied machine learning to sales data to surface customer insights and purchasing trends.',
  },
];

const Experience = () => (
  <section id="experience" className="experience">
    <h2 className="experience__title">Experience</h2>
    <p className="experience__subtitle">
      Where I've gained experience within engineering, data, and automation thus far.
    </p>

    <div className="exp">
      {experiences.map((item) => (
        <div className="exp__item" key={item.company}>
          <div className="exp__badge">
            {item.logo ? (
              <img src={item.logo} alt={item.company} />
            ) : (
              <span className="exp__monogram">{item.monogram}</span>
            )}
          </div>
          <div className="exp__content">
            <div className="exp__head">
              <h3 className="exp__role">{item.role}</h3>
              <span className="exp__date">{item.date}</span>
            </div>
            <div className="exp__company">{item.company}</div>
            <p className="exp__desc">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Experience;
