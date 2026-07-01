import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const interests = [
    'Artificial Intelligence',
    'Machine Learning',
    'Full Stack Development',
    'IoT Systems',
    'Software Engineering'
  ];

  return (
    <section id="about" className="container">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 style={{ marginBottom: '1rem' }}>Introduction</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            I am Ayush Raj, a dedicated Computer Science Engineering student at Vel Tech University. 
            I have a strong passion for solving real-world problems using cutting-edge technologies. 
            My journey in tech involves exploring the depths of AI, building scalable full-stack applications, 
            and tinkering with IoT hardware.
          </p>
        </motion.div>

        <motion.div 
          className="card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 style={{ marginBottom: '1rem' }}>Career Objective</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            To leverage my skills in Artificial Intelligence and Software Development to create 
            innovative, impactful, and accessible solutions that enhance the quality of life and 
            drive technological progress.
          </p>
          <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>Areas of Interest</h4>
          <div className="tags-container">
            {interests.map((interest, index) => (
              <span key={index} className="tag">{interest}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
