import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'Java', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'C/C++', level: 75 },
      { name: 'SQL', level: 80 }
    ]
  },
  {
    title: 'AI & Data Science',
    skills: [
      { name: 'Machine Learning', level: 85 },
      { name: 'Deep Learning', level: 80 },
      { name: 'TensorFlow / Scikit-Learn', level: 85 },
      { name: 'Pandas / NumPy', level: 90 },
      { name: 'Statistics', level: 75 }
    ]
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'React', level: 85 },
      { name: 'Node.js', level: 75 },
      { name: 'Flask / Django', level: 80 },
      { name: 'HTML / CSS', level: 90 }
    ]
  },
  {
    title: 'IoT & Embedded',
    skills: [
      { name: 'Arduino', level: 85 },
      { name: 'ESP32 / Raspberry Pi', level: 80 },
      { name: 'Sensor Integration', level: 85 }
    ]
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL / PostgreSQL', level: 85 },
      { name: 'SQLite', level: 90 }
    ]
  },
  {
    title: 'DevOps & Tools',
    skills: [
      { name: 'Git / Docker', level: 75 },
      { name: 'Kubernetes / Linux', level: 70 },
      { name: 'AWS Basics', level: 65 }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="container">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <motion.div 
            key={index} 
            className="card skill-category"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <h3>{category.title}</h3>
            {category.skills.map((skill, sIndex) => (
              <div key={sIndex} className="skill-item">
                <div className="skill-info">
                  <span>{skill.name}</span>
                  <span className="text-gradient">{skill.level}%</span>
                </div>
                <div className="skill-bar-bg">
                  <motion.div 
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                  ></motion.div>
                </div>
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
