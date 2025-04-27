import React from 'react';
import '../styles/Contact.css';

const Contact = () => (
  <section id="contact" className="contact">
    <h2 className="contact__title">Contact</h2>
    <form className="contact__form" onSubmit={e => e.preventDefault()}>
      <input type="text" placeholder="Name" className="contact__field" />
      <textarea placeholder="Message" className="contact__field contact__message" />
      <input type="email" placeholder="Email" className="contact__field" />
      <input type="tel" placeholder="Phone" className="contact__field" />
      <button type="submit" className="contact__btn">Send</button>
    </form>
  </section>
);

export default Contact;