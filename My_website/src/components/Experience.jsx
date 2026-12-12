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
      'Advised customers on Oracle products and built a Python tool that uses semantic search to draft compliance documents.',
  },
  {
    role: 'NPI Engineer Co-op',
    company: 'Entegris',
    date: '2023',
    logo: Img2,
    description:
      'Helped develop automated test fixtures that cut electrical board testing time by up to 97%.',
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

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="wrap">
        <h2 className="section-title">Experience</h2>
        {experiences.map(item => (
          <article className="job" key={item.company}>
            <div className="job__logo"><img src={item.logo} loading="lazy" alt="" /></div>
            <div>
              <h3>{item.role}</h3>
              <p>{item.company}</p>
            </div>
            <span>{item.date}</span>
            <p className="body-copy">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
