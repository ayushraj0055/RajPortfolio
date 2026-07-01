import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const Contact = () => {
  return (
    <section id="contact" className="container">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-content">
        <motion.div 
          className="contact-info card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 style={{ marginBottom: '1.5rem' }}>Contact Information</h3>
          
          <div className="contact-item">
            <div className="contact-item-icon"><FiPhone /></div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Phone</p>
              <p style={{ fontWeight: 500 }}>+91 9142664133</p>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-item-icon"><FiMail /></div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email</p>
              <p style={{ fontWeight: 500 }}>
                <a href="mailto:ayusraj0055@gmail.com" className="hover-link">ayusraj0055@gmail.com</a>
              </p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-item-icon"><FiLinkedin /></div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>LinkedIn</p>
              <p style={{ fontWeight: 500 }}>
                <a href="https://www.linkedin.com/in/ayush-raj-922852288" target="_blank" rel="noopener noreferrer" className="hover-link">ayush-raj-922852288</a>
              </p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-item-icon"><FiGithub /></div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>GitHub</p>
              <p style={{ fontWeight: 500 }}>
                <a href="https://github.com/ayushraj0055" target="_blank" rel="noopener noreferrer" className="hover-link">ayushraj0055</a>
              </p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-item-icon"><SiLeetcode /></div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>LeetCode</p>
              <p style={{ fontWeight: 500 }}>
                <a href="https://leetcode.com/u/ayush1raj/" target="_blank" rel="noopener noreferrer" className="hover-link">ayush1raj</a>
              </p>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-item-icon"><FiMapPin /></div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Address</p>
              <p style={{ fontWeight: 500 }}>Pahleza Shahpur Diyara, Bihar, India</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="contact-form card"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 style={{ marginBottom: '1.5rem' }}>Send me a message</h3>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <textarea placeholder="Your Message" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              <FiSend /> Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
