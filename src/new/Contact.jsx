import React from 'react';

const Contact = () => {
  return (
    <div className="container contact-section">
      <h1 className="contact-title">Get In Touch</h1>
      <p className="contact-subtitle">
        I am currently open to new opportunities and collaborations. 
        Whether you have a question or just want to say hi, my inbox is always open!
      </p>

      <div className="contact-grid">
        {/* Email Card */}
        <div className="contact-card">
          <i className="fas fa-envelope"></i>
          <h3>Email</h3>
          <p>natnael.enyew@example.com</p>
          <a href="mailto:natnaelenyew1@gmail.com" className="contact-link">Send Message</a>
        </div>

        {/* LinkedIn Card */}
        <div className="contact-card">
          <i className="fab fa-linkedin"></i>
          <h3>LinkedIn</h3>
          <p>Connect with me professionally</p>
          <a href="https://linkedin.com/in/leantan23" target="_blank" rel="noreferrer" className="contact-link">View Profile</a>
        </div>

        {/* GitHub Card */}
        <div className="contact-card">
          <i className="fab fa-github"></i>
          <h3>GitHub</h3>
          <p>Check out my latest projects</p>
          <a href="https://github.com/leantan23" target="_blank" rel="noreferrer" className="contact-link">Follow Me</a>
        </div>

        {/* Telegram Card (Popular for developers in Ethiopia) */}
        <div className="contact-card">
          <i className="fab fa-telegram"></i>
          <h3>Telegram</h3>
          <p>Fast and direct messaging</p>
          <a href="https://t.me/leantan23" target="_blank" rel="noreferrer" className="contact-link">Chat Now</a>
        </div>
      </div>
    </div>
  );
};

export default Contact;