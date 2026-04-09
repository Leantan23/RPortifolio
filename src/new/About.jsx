import React from 'react';

const About = () => {
  return (
    <div className="container about-section">
      <h1 className="about-title">About Me</h1>
      
      <div className="about-content">
        <div className="about-text">
          <p>
            I am <strong>Natnael Enyew Dememew</strong>, a dedicated <strong>Computer Science student</strong> 
            currently pursuing my degree at <strong>Mizan-Tepi University (MTU)</strong>. 
            My academic journey is focused on mastering the complexities of modern software 
            engineering and full-stack development.
          </p>
          
          <h3>My Technical Focus</h3>
          <p>
            I specialize in developing efficient web applications using <strong>React, JavaScript, and PHP</strong>. 
            I have a strong interest in <strong>Low-Level Programming (8086 Assembly)</strong> 
            and <strong>Theoretical Computer Science</strong>, including Automata and Complexity.
          </p>
          
          <h3>Education & Goals</h3>
          <p>
            Beyond coding, I am passionate about numerical analysis and mathematical problem-solving. 
            My goal is to bridge the gap between academic theory and practical, real-world 
            software solutions that provide value to users.
          </p>
        </div>

        <div className="skills-grid">
          <div className="skill-item"><i className="fab fa-react"></i> React</div>
          <div className="skill-item"><i className="fab fa-js"></i> JavaScript</div>
          <div className="skill-item"><i className="fab fa-php"></i> PHP</div>
          <div className="skill-item"><i className="fas fa-database"></i> SQL</div>
        </div>
      </div>
    </div>
  );
};

export default About;