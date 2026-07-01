import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiCode, FiActivity, FiUsers, FiStar } from 'react-icons/fi';

const Achievements = () => {
  const stats = [
    { title: '6+', label: 'Major Projects' },
    { title: '200+', label: 'DSA Problems Solved' },
    { title: '9.0', label: 'CGPA' },
    { title: '1', label: 'Internship' }
  ];

  const achievementsList = [
    { text: 'Top 20 Finalist among 100+ teams at IIT Madras ImpactForge Competition', icon: <FiAward /> },
    { text: 'Solved 200+ DSA problems across various platforms', icon: <FiCode /> },
    { text: 'Built multiple AI and Full Stack scalable projects', icon: <FiActivity /> },
    { text: 'Organized and participated in numerous technical events', icon: <FiUsers /> },
    { text: 'Active GitHub contributor with a strong streak', icon: <FiStar /> }
  ];

  return (
    <section id="achievements" className="container">
      <h2 className="section-title">Portfolio Statistics & Achievements</h2>
      
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            className="card stat-card"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <h3>{stat.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="achievements-list">
        {achievementsList.map((item, index) => (
          <motion.div 
            key={index}
            className="achievement-item"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="achievement-icon">{item.icon}</div>
            <p style={{ fontWeight: 500 }}>{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
