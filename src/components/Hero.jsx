import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="hero" className="hero container">
      <div className="hero-content">
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Hi, I'm <span className="text-gradient">Ayush Raj</span></h1>
          <h2>AI Developer | Full Stack Developer</h2>
          <p style={{ marginBottom: '2rem', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            Computer Science Engineering Student passionate about building scalable web applications and intelligent systems.
          </p>
          <div className="hero-buttons">
            <a href="/resume.pdf" download className="btn btn-primary">
              <FiDownload /> Download Resume
            </a>
            <Link to="contact" smooth={true} duration={500} offset={-70} className="btn btn-outline">
              <FiMail /> Contact Me
            </Link>
          </div>
          <div className="hero-socials" style={{ display: 'flex', gap: '1.25rem', marginTop: '1.5rem' }}>
            <a href="https://github.com/ayushraj0055" target="_blank" rel="noopener noreferrer" className="social-icon-link" title="GitHub">
              <FiGithub size={22} />
            </a>
            <a href="https://www.linkedin.com/in/ayush-raj-922852288" target="_blank" rel="noopener noreferrer" className="social-icon-link" title="LinkedIn">
              <FiLinkedin size={22} />
            </a>
            <a href="https://leetcode.com/u/ayush1raj/" target="_blank" rel="noopener noreferrer" className="social-icon-link" title="LeetCode">
              <SiLeetcode size={22} />
            </a>
            <a href="mailto:ayusraj0055@gmail.com" className="social-icon-link" title="Email">
              <FiMail size={22} />
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-blob"></div>
          <img src="/profile.png" alt="Ayush Raj" className="hero-image floating" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
