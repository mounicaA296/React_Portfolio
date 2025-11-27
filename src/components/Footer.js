import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="social-links">
            <a href="#" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>
          </div>
          <p>&copy; 2024 John Doe. All rights reserved.</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--primary-color);
          color: var(--white);
          padding: 2rem 0;
          text-align: center;
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-links a {
          color: var(--white);
          font-size: 1.5rem;
          transition: color 0.3s ease;
        }

        .social-links a:hover {
          color: var(--secondary-color);
        }
      `}</style>
    </footer>
  );
};

export default Footer;