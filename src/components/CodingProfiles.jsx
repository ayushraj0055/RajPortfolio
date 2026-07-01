import React from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiCode } from 'react-icons/fi';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';

const CodingProfiles = () => {
  const profiles = [
    { name: 'GitHub', icon: <FiGithub />, link: 'https://github.com/ayushraj0055' },
    { name: 'LinkedIn', icon: <FiLinkedin />, link: 'https://www.linkedin.com/in/ayush-raj-922852288' },
    { name: 'LeetCode', icon: <SiLeetcode />, link: 'https://leetcode.com/u/ayush1raj/' },
    { name: 'HackerRank', icon: <SiHackerrank />, link: 'https://hackerrank.com/ayushraj' },
    { name: 'CodeStudio', icon: <FiCode />, link: 'https://codestudio.com/ayushraj' }
  ];

  const selectLastHalfYear = contributions => {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();
    const shownMonths = 6;
    
    return contributions.filter(day => {
      const date = new Date(day.date);
      const monthOfDay = date.getMonth();
      
      return (
        date.getFullYear() === currentYear &&
        monthOfDay > currentMonth - shownMonths &&
        monthOfDay <= currentMonth
      );
    });
  };

  return (
    <section id="coding-profiles" className="container">
      <h2 className="section-title">Coding Profiles & Activity</h2>
      
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3rem' }}>
        {profiles.map((profile, index) => (
          <a key={index} href={profile.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {profile.icon} {profile.name}
          </a>
        ))}
      </div>

      <motion.div 
        className="card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ overflowX: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <h3 style={{ marginBottom: '1.5rem', alignSelf: 'flex-start' }}>GitHub Contributions</h3>
        {/* Placeholder for GitHub username. You can change 'ayushraj' to your actual username */}
        <GitHubCalendar 
          username="ayushraj0055" 
          transformData={selectLastHalfYear}
          colorScheme="dark"
          hideTotalCount={true}
          style={{ width: '100%' }}
        />
      </motion.div>
    </section>
  );
};

export default CodingProfiles;
