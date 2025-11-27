import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate full-stack developer with experience creating web applications. 
              I love turning complex problems into simple, beautiful designs and writing clean, 
              efficient code.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, 
              contributing to open-source projects, or learning new skills to enhance my development capabilities.
            </p>
            <div className="about-details">
              <div className="detail-item">
                <strong>Email:</strong> your.email@example.com
              </div>
              <div className="detail-item">
                <strong>Location:</strong> Your City, Country
              </div>
              <div className="detail-item">
                <strong>Education:</strong> Your Degree
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;