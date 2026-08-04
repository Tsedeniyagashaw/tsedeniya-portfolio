import React from "react";
import { motion } from "framer-motion";

import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiBootstrap,
  SiSass,
  SiJquery,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiMongodb,
  SiMysql,
  SiFigma,
  SiPostman,
  SiNpm,
} from "react-icons/si";

import {
  FaJava,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

const categories = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: <SiReact /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "HTML", icon: <SiHtml5 /> },
      { name: "CSS", icon: <SiCss3 /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Bootstrap", icon: <SiBootstrap /> },
      { name: "SASS", icon: <SiSass /> },
      { name: "jQuery", icon: <SiJquery /> },
      { name: "Vite", icon: <SiVite /> },
    ],
  },

  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "PHP", icon: <SiPhp /> },
      { name: "Java", icon: <FaJava /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
    ],
  },

  {
    title: "Tools & Design",
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Figma", icon: <SiFigma /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "npm", icon: <SiNpm /> },
    ],
  },
];

function Skill({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.05, }}
     
      className="group flex items-center gap-2 px-4 py-3 rounded-sm hover:text-[#4C1D95] text-gray-900 border border-gray-300   cursor-default hover:border hover:border-[#4C1D95]">
      <span className="text-md font-medium transition-transform duration-300 group-hover:rotate-12">
        {skill.icon}
      </span>

      <span className="font-small text-sm whitespace-nowrap">
        {skill.name}
      </span>
    </motion.div>
  );
}

function Category({ title, skills, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-[2px] bg-[#4C1D95]" />

          <h3 className="text-xl font-semibold text-[#4C1D95]">
            {title}
          </h3>
        </div>

     
      </div>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill, index) => (
          <Skill
            key={skill.name}
            skill={skill}
            index={index}
          />
        ))}
      </div>
    </motion.div>
  );
}
function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-10 md:px-20 pt-0 pb-28">
      <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
 className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900"> Skills </h2>      
         <div className="w-20 h-1 bg-[#4C1D95] mx-auto mt-4 rounded-full"/>
          <p className="uppercase tracking-[0.25em] text-sm text-gray-500 mt-4">
          Technologies I Work With</p>
</motion.div>
      <div className="mt-16 space-y-10">
        {categories.map((category, index) => (
          <Category key={category.title}
            {...category}
            delay={index * 0.15}
          />
        ))}
      </div>
    </section>
  );
}

export default Skills;