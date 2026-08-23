import React from 'react';
import '../styles/Contact.css';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';

const links = [
  {
    label: 'chokwatana.i@northeastern.edu',
    href: 'mailto:chokwatana.i@northeastern.edu',
    icon: <FiMail />,
  },
  {
    label: 'linkedin.com/in/israchokwatana',
    href: 'https://www.linkedin.com/in/israchokwatana/',
    icon: <FaLinkedin />,
  },
  {
    label: 'github.com/Isra3750',
    href: 'https://github.com/Isra3750',
    icon: <FaGithub />,
  },
];

const Contact = () => (
  <section id="contact" className="contact">
    <h2 className="contact__title">Contact info</h2>
    <p className="contact__subtitle">A brief summary of my contact info.</p>

    <div className="contact__card">
      <h3 className="contact__name">Isra Chokwatana</h3>
      <p className="contact__role">Student · M.S. ECE @ Northeastern</p>
      <p className="contact__location">Boston, MA</p>

      <div className="contact__links">
        {links.map((link) => (
          <a
            className="contact__link"
            key={link.href}
            href={link.href}
            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
          >
            <span className="contact__link-icon">{link.icon}</span>
            <span className="contact__link-label">{link.label}</span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Contact;
