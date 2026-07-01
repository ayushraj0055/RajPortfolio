import React from 'react';
import { FiHeart, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
          <a href="https://github.com/ayushraj0055" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }} className="social-icon-link" title="GitHub">
            <FiGithub />
          </a>
          <a href="https://www.linkedin.com/in/ayush-raj-922852288" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }} className="social-icon-link" title="LinkedIn">
            <FiLinkedin />
          </a>
          <a href="https://leetcode.com/u/ayush1raj/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }} className="social-icon-link" title="LeetCode">
            <SiLeetcode />
          </a>
          <a href="mailto:ayusraj0055@gmail.com" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }} className="social-icon-link" title="Email">
            <FiMail />
          </a>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
          Designed and Built with <FiHeart style={{ color: 'red', display: 'inline', margin: '0 4px' }} /> by Ayush Raj
        </p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
          &copy; {new Date().getFullYear()} Ayush Raj. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
