import React from 'react';

const Projects = () => {
  const myProjects = [
    {
      title: "Library Management System",
      tech: "PHP | MySQL | Bootstrap",
      desc: "A fresh implementation of a digital library for managing books, student records, and borrowing history.",
      link: "https://github.com/Leantan23/LIBRARY-MANAGEMENT-FRESH"
    },
    {
      title: "CV Builder",
      tech: "React | JavaScript",
      desc: "A dynamic web application that allows users to generate professional resumes in a structured format.",
      link: "https://github.com/Leantan23/CV-Builder"
    },
    {
      title: "User Management Backend",
      tech: "Node.js | Express | API",
      desc: "A robust backend system designed to handle user authentication, registration, and profile management.",
      link: "https://github.com/Leantan23/user-manage-backend"
    },
    {
      title: "Food Ordering Platform",
      tech: "Full-Stack (PHP/React)",
      desc: "A comprehensive sample project for online food ordering, focusing on UI/UX and order processing.",
      link: "https://github.com/Leantan23/food-order-sample"
    },
    {
      title: "React Login Interface",
      tech: "React | CSS Grid",
      desc: "A sleek, responsive front-end login form featuring modern validation and a black-themed design.",
      link: "https://github.com/Leantan23/login-form-react-front-end"
    },
    {
      title: "Practical Food App",
      tech: "JavaScript | HTML/CSS",
      desc: "A practical application project focused on managing food items and recipes.",
      link: "https://github.com/Leantan23/practical-food"
    }
  ];

  return (
    <div className="container projects-section">
      <h1 className="projects-title">Technical Projects</h1>
      <div className="projects-grid">
        {myProjects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-icon">
              <i className="fas fa-folder-open"></i>
            </div>
            <h3>{project.title}</h3>
            <span className="tech-stack">{project.tech}</span>
            <p>{project.desc}</p>
            <a href={project.link} target="_blank" rel="noreferrer" className="github-btn">
              <i className="fab fa-github"></i> View Repo
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;