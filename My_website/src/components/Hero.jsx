import '../styles/Hero.css'
import profile from '../Assets/profile2.jpg'
import skyline from '../Assets/bkk_skyline.jpg'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiChevronDown } from 'react-icons/fi'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <img className="hero__skyline" alt="" src={skyline} fetchPriority="high" />
      <div className="hero__content">
        <img className="hero__avatar" src={profile} alt="Isra Chokwatana" />
        <h1>Isra Chokwatana</h1>
        <p>Graduate Student @ <strong>Northeastern University</strong></p>
        <div className="hero__socials">
          <a href="https://www.linkedin.com/in/israchokwatana/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href="https://github.com/Isra3750" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
        </div>
        <a className="hero__scroll" href="#about" aria-label="Scroll to About"><FiChevronDown /></a>
      </div>
    </section>
  )
}
