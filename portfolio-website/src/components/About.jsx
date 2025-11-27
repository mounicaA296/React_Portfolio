import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate full-stack developer with 3 years of experience creating web applications. 
              I love turning complex problems into simple, beautiful designs and writing clean, 
              efficient code that delivers exceptional user experiences.
            </p>
            <p>
              My expertise spans both frontend and backend development, with a focus on modern 
              JavaScript frameworks and cloud technologies. I'm constantly learning and adapting 
              to new technologies to stay at the forefront of web development.
            </p>
            <div className="about-details">
              <div className="detail-item">
                <strong>Email:</strong> john.doe@email.com
              </div>
              <div className="detail-item">
                <strong>Location:</strong> New York, USA
              </div>
              <div className="detail-item">
                <strong>Education:</strong> BS in Computer Science
              </div>
              <div className="detail-item">
                <strong>Experience:</strong> 3+ Years
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;