import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Natnael's Portfolio. All rights reserved.</p>
      <div className="social-links">
<a href="https://github.com/leantan23" target="_blank" rel="noreferrer">
          <i className="fab fa-github"></i> GitHub
        </a>
      <a href="https://linkedin.com/in/leantan23" target="_blank" rel="noreferrer">
          <i className="fab fa-linkedin"></i> LinkedIn
        </a>
      </div>
    </footer>
  );
};

export default Footer;