import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiMonitor, FiCloud, FiDatabase } from 'react-icons/fi';
import { FaPython, FaJava } from 'react-icons/fa';

const Certifications = () => {
  const certifications = [
    { title: 'Machine Learning', icon: <FiCpu /> },
    { title: 'Python Programming', icon: <FaPython /> },
    { title: 'Web Development', icon: <FiMonitor /> },
    { title: 'AWS Cloud', icon: <FiCloud /> },
    { title: 'Java Programming', icon: <FaJava /> }
  ];

  return (
    <section id="certifications" className="container">
      <h2 className="section-title">Certifications</h2>
      <div className="certs-grid">
        {certifications.map((cert, index) => (
          <motion.div 
            key={index}
            className="card cert-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <div className="cert-icon">{cert.icon}</div>
            <h3 style={{ fontSize: '1.1rem' }}>{cert.title}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
