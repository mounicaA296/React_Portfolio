import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution built with MERN stack. Features include user authentication, product management, shopping cart, payment integration with Stripe, and admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe', 'JWT'],
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, team collaboration features, and progress tracking.',
      technologies: ['React', 'Firebase', 'Material-UI', 'Context API'],
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather information dashboard with location-based forecasts, interactive charts, and severe weather alerts. Integrates with multiple weather APIs.',
      technologies: ['JavaScript', 'Chart.js', 'REST API', 'CSS3'],
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      title: 'Social Media App',
      description: 'A social media platform with features like posting, liking, commenting, real-time messaging, and user profiles. Built with modern web technologies.',
      technologies: ['React', 'Socket.io', 'MongoDB', 'Node.js', 'Cloudinary'],
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} className="btn" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={project.demo} className="btn btn-outline" style={{borderColor: '#3498db', color: '#3498db'}} target="_blank" rel="noopener noreferrer">Live Demo</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;