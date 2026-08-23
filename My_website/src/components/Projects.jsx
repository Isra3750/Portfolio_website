import React from 'react';
import '../styles/Projects.css';
import torImg from '../Assets/TOR_website.png';
import windImg from '../Assets/Windhawks.png';
import entegrisImg from '../Assets/Entegris_fixture_example.png';
import dartsImg from '../Assets/Darts_Time_series.jpg';

/*
 * ─────────────────────────────────────────────────────────────
 *  HOW TO ADD A PROJECT IMAGE (featured cards)
 *  1. Drop your image into  src/Assets/  (e.g. tor.jpg)
 *  2. Import it at the top:  import torImg from '../Assets/tor.jpg';
 *  3. Set it on the project below:  image: torImg
 *  Until then, a colored placeholder panel is shown.
 * ─────────────────────────────────────────────────────────────
 */

const featuredProjects = [
  {
    title: 'TOR Automation',
    meta: 'VST ECS · 2024 – 2025',
    description:
      'Flask web app that auto-generates Terms of Reference compliance documents, scoring each customer requirement against a 100+ vendor datasheet library with an ONNX semantic-similarity model and exporting a color-coded, review-ready spreadsheet.',
    image: torImg,
    contain: true,
    accent: 'linear-gradient(160deg, #eef1f5 0%, #dfe4ea 100%)',
  },
  {
    title: 'Wind Turbine Control',
    meta: 'Collegiate Wind Competition · 2022 – 2023',
    description:
      'Owned the turbine-side control system: an Arduino state machine driving blade pitch and braking from live RPM feedback, holding the turbine in its operating range across 5–22 m/s winds and validated in wind-tunnel testing.',
    image: windImg,
    accent: 'linear-gradient(160deg, #dcefff 0%, #c2e1ff 100%)',
  },
  {
    title: 'Entegris Test & Dispensing',
    meta: 'Entegris · 2023',
    description:
      'Translated electrical test requirements into a 60-probe bed-of-nails fixture and automated the data acquisition, cutting board test time from 4 hours to 5 minutes. Also set the baseline programs for robotic epoxy dispensing.',
    image: entegrisImg,
    accent: 'linear-gradient(160deg, #f0ece8 0%, #e2dbd4 100%)',
  },
  {
    title: 'S&P 500 Forecasting',
    meta: 'Thammasat University · AI Lab · 2025',
    description:
      'Benchmarked eight forecasting models — Naïve and ARIMA through LightGBM, LSTM, and N-BEATS — on weekly S&P 500 closes across three horizons, cutting MAE up to 40% below the linear-trend baseline.',
    image: dartsImg,
    contain: true,
    flushBottom: true,
    accent: 'linear-gradient(160deg, #e3f4ee 0%, #cdebe0 100%)',
  },
];

const otherProjects = [
  {
    title: 'Fog Flagging for PM Sensors',
    description:
      'Merged iSUPER, Weather Underground, and NOAA ASOS feeds onto a common time grid and trained a Gaussian Mixture Model that flags fog events at ~83% recall.',
    tags: ['Python', 'GMM', 'ML'],
  },
  {
    title: 'PointCloud Object Measurement',
    description:
      'Staged Open3D pipeline that strips the table plane with RANSAC, clusters objects with DBSCAN, and estimates box dimensions within 5% of true volume.',
    tags: ['Open3D', 'RANSAC', 'DBSCAN'],
  },
  {
    title: 'Oracle RAG Chatbot',
    description:
      'LangChain and Streamlit assistant answering Oracle/SQL questions over a curated document set, backed by Oracle Database 23ai and run in Docker.',
    tags: ['LangChain', 'RAG', 'Oracle 23ai'],
  },
  {
    title: 'RDT Protocol over UDP',
    description:
      'Go-Back-N reliable transfer in Python with packet segmentation, ACK handling, timers, and retransmission, tested under simulated bit errors and packet loss.',
    tags: ['Python', 'Networking'],
  },
  {
    title: 'Joystick & Gyroscope Game Control',
    description:
      'Joystick and MPU-6050 readings parsed over serial for real-time directional control, with KiCad schematics and buzzer feedback on in-game events.',
    tags: ['Embedded', 'Sensors', 'KiCad'],
  },
  {
    title: 'Fan Control System',
    description:
      'Arduino Mega 2560 with an L293D driver and DS1307 real-time clock regulating fan speed and direction on timer interrupts, with live status on an LCD.',
    tags: ['Arduino', 'Embedded', 'RTC'],
  },
  {
    title: 'Reflex Tester Circuit',
    description:
      'Two-player reaction game built from dual 555 timers, BJTs, and resistive touch inputs, with lockout logic that prevents simultaneous wins.',
    tags: ['Circuits', '555', 'Multisim'],
  },
  {
    title: 'Electronic Candle',
    description:
      'Fully analog candle that lights on a button press and blows out on sound, using an LM741 microphone front end and a BJT SR latch.',
    tags: ['Analog', 'Op-amps'],
  },
  {
    title: 'ATtiny85 Buzzer Module',
    description:
      'Low-power, battery-operated beeping device programmed onto an ATtiny85 using an Arduino Uno as ISP and housed in a compact enclosure.',
    tags: ['ATtiny85', 'ISP'],
  },
];

const Projects = () => (
  <section id="projects" className="projects">
    <h2 className="projects__title">Projects</h2>
    <p className="projects__subtitle">
      A selection of things I've built across software, hardware, and everything in between.
    </p>

    {/* Featured — Apple "essentials" style */}
    <div className="projects__featured">
      {featuredProjects.map((p, i) => (
        // Alternate text placement per position: top, bottom / bottom, top
        <article
          className={`pfeat ${i === 1 || i === 2 ? 'pfeat--bottom' : ''} ${
            p.contain ? 'pfeat--white' : ''
          }`}
          key={p.title}
        >
          <div className="pfeat__head">
            <h3 className="pfeat__title">{p.title}</h3>
            <p className="pfeat__meta">{p.meta}</p>
            <p className="pfeat__desc">{p.description}</p>
          </div>
          <div
            className={`pfeat__media ${p.contain ? 'pfeat__media--contain' : ''} ${
              p.flushBottom ? 'pfeat__media--flush-bottom' : ''
            }`}
            style={p.image ? undefined : { background: p.accent }}
          >
            {p.image ? (
              <img src={p.image} alt={p.title} className="pfeat__img" />
            ) : (
              <span className="pfeat__placeholder">Add project image</span>
            )}
          </div>
        </article>
      ))}
    </div>

    {/* The rest — compact boxes */}
    <h3 className="projects__more-title">More Projects</h3>
    <div className="projects__grid">
      {otherProjects.map((p) => (
        <article className="pmini" key={p.title}>
          <h4 className="pmini__title">{p.title}</h4>
          <p className="pmini__desc">{p.description}</p>
          <div className="pmini__tags">
            {p.tags.map((tag) => (
              <span className="pmini__tag" key={tag}>{tag}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
