import React, { useEffect, useRef, useState } from 'react';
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

const About = () => {
  const fillRef = useRef(null);

  const [filled, setFilled] = useState(false);

  // Colour wipe on "software and hardware": the moment the line scrolls into
  // view it fills all the way red, and it drains all the way back out once the
  // line leaves. CSS owns the timing — this only flips the switch.
  useEffect(() => {
    const el = fillRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFilled(entry.isIntersecting),
      // Pull the trigger line 12% up from the bottom edge so the wipe starts
      // once the text is properly on screen, not on its very first pixel.
      { rootMargin: '0px 0px -12% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about">
      <h2 className="about__title">About</h2>

      <p className="about__lead">
        Hi there, I'm Isra <br /> — an aspiring Computer Engineer who likes learning about
        new things within the{' '}
        <span
          className={`about__hl about__hl--fill ${filled ? 'is-filled' : ''}`}
          ref={fillRef}
        >
          software and hardware
        </span>{' '}
        fields:{' '}
        <span className="about__hl"></span>AI, robotics, circuitry, and the such.
      </p>

      <p className="about__sub">
        Currently earning my Master's at Northeastern University, worked as a Pre-sales Engineer for a year. Previously graduated Summa Cum
        Laude in ECE from UMass Lowell. Originally from Bangkok — Presently in Boston.
      </p>

      <h3 className="about__subhead">Education</h3>
      <div className="about__edu">
        {education.map((e) => (
          <div className="edu" key={e.school}>
            <div className="edu__badge">
              <img src={e.logo} alt={e.school} />
            </div>
            <div className="edu__content">
              <div className="edu__school">{e.school}</div>
              <div className="edu__degree">{e.degree}</div>
              <div className="edu__meta">{e.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
