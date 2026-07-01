import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <section id="experience" className="container">
      <h2 className="section-title">Experience</h2>
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <motion.div 
            className="timeline-content"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Software Developer Intern</h3>
            <div className="company">Techciti Software Consulting Pvt Ltd, Bangalore</div>
            <ul>
              <li>Contributed to feature development for scalable web applications, resulting in enhanced user engagement.</li>
              <li>Collaborated actively with cross-functional teams to identify, debug, and resolve critical bugs.</li>
              <li>Participated in software testing phases ensuring high performance and reliability of the final product.</li>
              <li>Assisted in process optimization to streamline development workflows.</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
