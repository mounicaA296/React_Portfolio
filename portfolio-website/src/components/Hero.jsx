import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Hi, I'm John Doe</h1>
          <h2>Full Stack Developer</h2>
          <p>I create amazing web experiences using modern technologies and best practices. Passionate about building efficient, scalable, and user-friendly applications.</p>
          <div className="hero-buttons">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;