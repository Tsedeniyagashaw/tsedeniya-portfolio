import React from 'react';
import { motion } from 'framer-motion';

function Skills() {
  const skills = [
    "HTML", "CSS", "JavaScript", "JQuery", "ReactJS",
    "TailwindCSS", "Bootstrap", "SASS", "ExpressJS",
    "NodeJS", "PHP", "MySQL", "MongoDB", "Git/Github","JAVA"
  ];

  return (
    <div id='skills' className="max-w-7xl mx-auto p-6">
      <span className="text-gray-600 font-semibold uppercase tracking-wide">My Skills</span>
      <h1 className="text-3xl font-bold my-4 text-gray-800">My Expertise</h1>
      
      <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="bg-white hover:bg-purple-100 border border-gray-300 transition-all duration-300 text-center py-4 rounded-xl shadow-md hover:shadow-xl cursor-pointer font-medium text-gray-700"
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }} 
            whileHover={{ scale: 1.05, y: -5 }} 
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
