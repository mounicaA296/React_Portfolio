import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate full-stack developer with 3 years of experience 
              creating web applications. I love turning complex problems into 
              simple, beautiful designs.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, 
              contributing to open-source projects, or enjoying outdoor activities.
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
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .about-text p {
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          line-height: 1.8;
        }

        .about-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }

        .detail-item {
          background: var(--light-bg);
          padding: 1rem;
          border-radius: 5px;
          border-left: 4px solid var(--secondary-color);
        }
      `}</style>
    </section>
  );
};

export default About;