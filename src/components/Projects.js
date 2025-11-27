import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React and Node.js',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application',
      technologies: ['React', 'Firebase', 'Material-UI'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather information dashboard',
      technologies: ['JavaScript', 'API', 'Chart.js'],
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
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
                <a href={project.github} className="btn">GitHub</a>
                <a href={project.demo} className="btn btn-outline">Live Demo</a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .project-card {
          background: var(--white);
          padding: 2rem;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
          border: 1px solid #e0e0e0;
        }

        .project-card:hover {
          transform: translateY(-5px);
        }

        .project-card h3 {
          color: var(--primary-color);
          margin-bottom: 1rem;
        }

        .project-card p {
          margin-bottom: 1.5rem;
          color: #666;
        }

        .technologies {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .tech-tag {
          background: var(--light-bg);
          color: var(--primary-color);
          padding: 0.3rem 0.8rem;
          border-radius: 15px;
          font-size: 0.8rem;
          font-weight: bold;
        }

        .project-links {
          display: flex;
          gap: 1rem;
        }

        .btn-outline {
          background: transparent;
          border: 2px solid var(--secondary-color);
          color: var(--secondary-color);
        }

        .btn-outline:hover {
          background: var(--secondary-color);
          color: var(--white);
        }
      `}</style>
    </section>
  );
};

export default Projects;