import { useRef, useState } from 'react';
import { FiArrowUpRight, FiPlus, FiX } from 'react-icons/fi';
import '../styles/Projects.css';
import torImg from '../Assets/TOR_website.png';
import windImg from '../Assets/Windhawks.png';
import entegrisImg from '../Assets/Entegris_fixture_example.png';
import dartsImg from '../Assets/Darts_Time_series.jpg';

const featuredProjects = [
  {
    title: 'TOR Automation',
    meta: 'VST ECS · 2024 – 2025',
    summary: 'Matching customer requirements against 100+ vendor datasheets.',
    description: 'I built a Flask app to draft Terms of Reference compliance documents. An ONNX model scores how closely each customer requirement matches the vendor datasheets. The app exports a color-coded spreadsheet so the team can review each match.',
    image: torImg,
    theme: 'tor',
  },
  {
    title: 'Wind Turbine Control',
    meta: 'Collegiate Wind Competition · 2022 – 2023',
    summary: 'Controlling blade pitch and braking in winds from 5 to 22 m/s.',
    description: 'I led development of the turbine-side control system for the UMass Lowell Windhawks. An Arduino state machine used live rotor speed readings to adjust blade pitch and apply the brake. We validated the controller in a wind tunnel.',
    image: windImg,
    theme: 'wind',
  },
  {
    title: 'Entegris Test & Dispensing',
    meta: 'Entegris · 2023',
    summary: 'Cutting circuit board test time from four hours to five minutes.',
    description: 'I translated electrical test requirements into a 60-probe bed-of-nails fixture and automated data collection. I also created the initial programs for a robot that dispensed epoxy.',
    image: entegrisImg,
    theme: 'fixture',
  },
  {
    title: 'S&P 500 Forecasting',
    meta: 'Thammasat University · AI Lab · 2025',
    summary: 'Comparing eight models across three forecasting horizons.',
    description: 'I benchmarked models including Naïve, ARIMA, LightGBM, LSTM and N-BEATS on weekly S&P 500 closing prices. The best results reduced mean absolute error by up to 40% compared with a linear trend.',
    image: dartsImg,
    theme: 'darts',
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

function Turbine() {
  return (
    <svg className="turbine" viewBox="0 0 500 300" aria-hidden="true">
      <g transform="translate(270 155) rotate(16)">
        <g stroke="white" strokeWidth=".7" fill="none" opacity=".48">
          <circle r="125" strokeDasharray="4 4" />
          <circle r="134" />
          <circle r="148" opacity=".5"/>
          <path d="M-170 0H170M0 -170V170" strokeDasharray="8 6"/>
        </g>
        <path d="M-6 0L-12 225H12L6 0" fill="#b7cce8" transform="rotate(-16)" />
        <g className="blades">
          {[0, 120, 240].map(angle => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d="M-4 0L-11 -29Q-11 -53 4 -124Q7 -129 7 -119L5 0Z" fill="white" />
              <path d="M-4 0L-11 -29L4 -124L-3 -30L2 0Z" fill="#dce7f2" />
            </g>
          ))}
        </g>
        <circle r="12" fill="#afc7df" />
        <circle r="9" cx="1" cy="-2" fill="white" />
      </g>
    </svg>
  )
}

function ProjectVisual({ project }) {
  return (
    <span className={`visual visual--${project.theme}`} aria-hidden="true">
      {project.theme === 'wind' && <Turbine />}
      <img src={project.image} alt="" loading="lazy" />
    </span>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const dialog = useRef(null)

  function showProject(project) {
    setSelected(project)
    dialog.current.showModal()
    dialog.current.scrollTop = 0
  }

  return (
    <section id="projects" className="section projects">
      <div className="wrap">
        <h2 className="section-title">Selected projects</h2>
        <div className="featured">
          {featuredProjects.map(project => (
            <button className="project" key={project.title} onClick={() => showProject(project)}
              aria-haspopup="dialog" aria-label={`View details for ${project.title}`}>
              <ProjectVisual project={project} />
              <span className="project__title">{project.title}<FiArrowUpRight /></span>
              <span className="body-copy">{project.summary}</span>
            </button>
          ))}
        </div>
        <dialog ref={dialog} className="project-modal" aria-labelledby="project-title"
          onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}>
          <button className="close" aria-label="Close project" onClick={() => dialog.current.close()}><FiX /></button>
          {selected && (
            <article>
              <ProjectVisual project={selected} />
              <div>
                <p className="project__meta">{selected.meta}</p>
                <h3 id="project-title" className="subheading">{selected.title}</h3>
                <p className="body-copy">{selected.description}</p>
              </div>
            </article>
          )}
        </dialog>
        <h3 className="subheading">More projects</h3>
        {otherProjects.map(project => (
          <details key={project.title}>
            <summary>
              <span>{project.title}</span>
              <small>{project.tags.join('  /  ')}</small>
              <FiPlus aria-hidden="true" />
            </summary>
            <p className="body-copy">{project.description}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
