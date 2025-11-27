import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Hi, I'm John Doe</h1>
          <h2>Full Stack Developer</h2>
          <p>I create amazing web experiences using modern technologies</p>
          <div className="hero-buttons">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          color: var(--white);
          padding: 150px 0 100px;
          text-align: center;
          min-height: 100vh;
          display: flex;
          align-items: center;
        }

        .hero-content h1 {
          font-size: 3.5rem;
          margin-bottom: 1rem;
        }

        .hero-content h2 {
          font-size: 2rem;
          margin-bottom: 1rem;
          color: #ecf0f1;
        }

        .hero-content p {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-outline {
          background: transparent;
          border: 2px solid var(--white);
        }

        .btn-outline:hover {
          background: var(--white);
          color: var(--primary-color);
        }

        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 2.5rem;
          }

          .hero-content h2 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;