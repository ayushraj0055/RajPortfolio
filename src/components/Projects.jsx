import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projectsData = [
  {
    title: 'Mental Wellness AI Platform',
    category: 'AI/ML',
    description: 'AI-powered stress and depression detection platform achieving 85% accuracy using a Random Forest model. Features a real-time prediction dashboard.',
    tags: ['React', 'Flask', 'Random Forest', 'Python']
  },
  {
    title: 'Smart Crop Yield Prediction System',
    category: 'AI/ML',
    description: 'Precision agriculture solution featuring a crop recommendation engine. Analyzes soil and weather data to provide ML-powered yield predictions.',
    tags: ['Machine Learning', 'Python', 'Data Analytics']
  },
  {
    title: 'InstaAid Healthcare Platform',
    category: 'Full Stack',
    description: 'Multi-user healthcare platform with real-time service booking and scalable backend architecture.',
    tags: ['React', 'Node.js', 'MySQL', 'Express']
  },
  {
    title: 'Smart Ventilation Controller',
    category: 'IoT',
    description: 'Energy-efficient ventilation system using CO₂ and VOC sensing. Features automatic exhaust fan control and an air quality dashboard.',
    tags: ['Arduino', 'ESP32', 'Sensors', 'C++']
  },
  {
    title: 'ISL to Speech Translator',
    category: 'AI/ML',
    description: 'Computer vision based recognition system that translates Indian Sign Language to speech. Developed as an accessibility solution.',
    tags: ['Computer Vision', 'Python', 'OpenCV']
  },
  {
    title: 'Healthcare On-Demand Platform',
    category: 'Full Stack',
    description: 'Subscription-based healthcare model allowing doctor consultation, nurse booking, and emergency healthcare services.',
    tags: ['React', 'Full Stack', 'Database']
  }
];

const categories = ['All', 'AI/ML', 'Full Stack', 'IoT'];

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(project => project.category === filter);

  return (
    <section id="projects" className="container">
      <h2 className="section-title">Projects</h2>
      
      <div className="project-filters">
        {categories.map((cat, index) => (
          <button 
            key={index}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence>
          {filteredProjects.map((project, index) => (
            <motion.div 
              key={project.title}
              className="card project-card"
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <div className="project-content">
                <h3 className="text-gradient">{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags-container">
                  {project.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="tag" style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;
