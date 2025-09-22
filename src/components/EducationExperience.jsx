import React from "react";
import { motion } from "framer-motion";

const educationData = [
  {
    title: "Bachelors of Science in Computer Science",
    school: "Unity University",
    year: "2022 - 2026",
    description:
      "Studied Data Structures and Algorithms, problem-solving techniques, and web development fundamentals, including HTML, CSS, JavaScript, and modern frontend practices, building a strong foundation for creating efficient and dynamic web applications.",
  }
];

const experienceData = [
  {
    title: "Frontend Developer Intern",
    company: "Kuraz Technologies",
    period: "July 2025 - Present",
    description:
      "Gained hands-on experience in building responsive and interactive web applications using React and TailwindCSS. Collaborated closely with backend developers to integrate APIs, handle data flow, and ensure seamless full-stack functionality, while applying modern frontend and UI/UX practices.",
  }
];

export default function EducationExperience() {
  return (
    <div id="education" className="min-h-5xl flex items-center justify-center p-6">
      <div className="p-8 md:p-12 max-w-6xl w-full grid md:grid-cols-2 gap-12">
  
        <motion.div
          className=""
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <h2 className="text-2xl font-bold mb-6">Education</h2>
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              className="mb-10 last:mb-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeInOut" }}
            >
              <h3 className="text-lg font-semibold">{edu.title}</h3>
              <p className="text-gray-600">
                {edu.school} • {edu.year}
              </p>
              <p className="mt-2 text-gray-700 leading-relaxed">{edu.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="md:border-l md:border-gray-300 md:pl-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <h2 className="text-2xl font-bold mb-6">Experience</h2>
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              className="mb-10 last:mb-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeInOut" }}
            >
              <h3 className="text-lg font-semibold">{exp.title}</h3>
              <p className="text-gray-600">
                {exp.company} | {exp.period}
              </p>
              <p className="mt-2 text-gray-700 leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
