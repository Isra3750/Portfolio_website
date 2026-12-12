import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import '../styles/Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <h2 className="section-title">Get in touch</h2>
        <a className="contact__email" href="mailto:chokwatana.i@northeastern.edu">
          chokwatana.i@northeastern.edu <FiArrowUpRight />
        </a>
        <div className="contact__socials">
          <a href="https://www.linkedin.com/in/israchokwatana/" target="_blank" rel="noreferrer">
            <FaLinkedin /> LinkedIn
          </a>
          <a href="https://github.com/Isra3750" target="_blank" rel="noreferrer">
            <FaGithub /> GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
