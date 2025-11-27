import React from 'react';
import { FaReact, FaNodeJs, FaJs, FaPython, FaGitAlt, FaDatabase } from 'react-icons/fa';

const Skills = () => {
  const skills = [
    { name: 'React', icon: <FaReact />, level: 90 },
    { name: 'JavaScript', icon: <FaJs />, level: 85 },
    { name: 'Node.js', icon: <FaNodeJs />, level: 80 },
    { name: 'Python', icon: <FaPython />, level: 75 },
    { name: 'Git', icon: <FaGitAlt />, level: 85 },
    { name: 'Database', icon: <FaDatabase />, level: 80 },
  ];

  return (
    <section id="skills" className="section" style={{ background: 'var(--light-bg)' }}>
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-icon">
                {skill.icon}
              </div>
              <h3>{skill.name}</h3>
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
              <span className="skill-percentage">{skill.level}%</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .skill-item {
          background: var(--white);
          padding: 2rem;
          border-radius: 10px;
          text-align: center;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
        }

        .skill-item:hover {
          transform: translateY(-5px);
        }

        .skill-icon {
          font-size: 3rem;
          color: var(--secondary-color);
          margin-bottom: 1rem;
        }

        .skill-item h3 {
          margin-bottom: 1rem;
          color: var(--primary-color);
        }

        .skill-bar {
          background: #e0e0e0;
          border-radius: 10px;
          height: 10px;
          margin: 1rem 0;
          overflow: hidden;
        }

        .skill-progress {
          background: var(--secondary-color);
          height: 100%;
          border-radius: 10px;
          transition: width 1s ease-in-out;
        }

        .skill-percentage {
          font-weight: bold;
          color: var(--primary-color);
        }
      `}</style>
    </section>
  );
};

export default Skills;