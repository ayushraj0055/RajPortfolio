import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const educationData = [
    {
      qual: 'B.Tech CSE',
      institute: 'Vel Tech University, Chennai',
      board: 'University',
      score: 'CGPA 9.0'
    },
    {
      qual: 'Class XII',
      institute: 'P.R College, Sonpur, Bihar',
      board: 'BSEB',
      score: '73.6%'
    },
    {
      qual: 'Class X',
      institute: 'Shiksha Niketan, Dighi Kalan, Hajipur, Bihar',
      board: 'CBSE',
      score: '80.8%'
    }
  ];

  return (
    <section id="education" className="container">
      <h2 className="section-title">Education</h2>
      <motion.div 
        className="education-table-wrapper"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <table>
          <thead>
            <tr>
              <th>Qualification</th>
              <th>Institute</th>
              <th>Board/University</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {educationData.map((item, index) => (
              <tr key={index}>
                <td style={{ fontWeight: 600 }}>{item.qual}</td>
                <td>{item.institute}</td>
                <td>{item.board}</td>
                <td><span className="text-gradient" style={{ fontWeight: 700 }}>{item.score}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </section>
  );
};

export default Education;
