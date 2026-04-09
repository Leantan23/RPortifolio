import React from 'react';
import { Link } from 'react-router-dom';
import myProfile from '../myphoto.jpg';

const Home = () => {
  return (
    <div className="container hero">
      {/* Top Section: Photo + Name + Title */}
      <div className="profile-header">
        <div className="profile-container">
          <img 
            src={myProfile} 
            alt="Natnael Enyew" 
            className="profile-photo" 
          />
        </div>
        
        <div className="intro-text">
          <h1>NATNAEL ENYEW DEMEMEW</h1>
          <h3 className="subtitle">Front-End Developer & CS Student</h3>
        </div>
      </div>

      {/* Bottom Section: Description */}
      <div className="description-box">
        <p>
          Welcome to my professional portfolio. I am a <strong>Computer Science student</strong> 
          at Mizan-Tepi University with a passion for building scalable web applications 
          and solving complex algorithmic problems.
        </p>
        <p>
          Currently focusing on <strong>React, JavaScript, and PHP</strong>. By <strong>learning React applications</strong>, 
          I enjoy bridging the gap between front-end aesthetics and back-end logic. 
          My goal is to create digital experiences that are both functional and user-centric.
        </p>
      </div>

      {/* Buttons to navigate to your projects */}
      <div className="cta-container">
        <Link to="/projects" className="btn-primary">
          <i className="fas fa-laptop-code"></i> View My Projects
        </Link>
        <a href="https://github.com/Leantan23" target="_blank" rel="noreferrer" className="btn-secondary">
          <i className="fab fa-github"></i> GitHub Profile
        </a>
      </div>
    </div>
  );
};

export default Home;