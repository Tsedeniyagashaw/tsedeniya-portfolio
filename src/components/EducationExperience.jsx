import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaLaptopCode } from "react-icons/fa";

const experienceData = [
  {
    title: "Frontend Developer Intern",
    company: "Kuraz Technologies",
    period: "July 2025 - Sep 2025",
    description:
      "Gained hands-on experience building responsive and interactive web applications using React and TailwindCSS. Collaborated with backend developers to integrate APIs, manage data flow, and apply modern frontend practices.",
  },
  {
    title: "Frontend Developer Intern",
    company: "Prodigy Infotech",
    period: "Mar 2025",
    description:
      "Successfully completed the internship and received a Letter of Recommendation for performance.",
  },
];


const educationData = [
    {
    title: "Data Structures & Algorithms Program",
    school: "A2SV (Africa to Silicon Valley)",
    year: "2026 - Present",
    description:
      "Studying data structures and algorithms, competitive programming, and software engineering practices while improving problem-solving skills through coding challenges.",
  },
  {
    title: "Bachelors of Science in Computer Science",
    school: "Unity University",
    year: "2022 - 2026",
    description:
      "Studied Data Structures and Algorithms, problem-solving techniques, and web development fundamentals, including HTML, CSS, JavaScript, and modern frontend practices, building a strong foundation for creating efficient and dynamic web applications.",
  },

];



const TimelineItem = ({ item, type, index }) => {
  return (
    <motion.div className="relative pl-8 mb-10 last:mb-0"
      initial={{ opacity: 0, y: 30,}} whileInView={{opacity: 1, y: 0,}}
      viewport={{once: true,}} transition={{duration: 0.6, delay: index * 0.15,}}>
      <div className="absolute -left-[9px] w-4 h-4 rounded-full bg-[#4C1D95] shadow-[0_0_15px_#4C1D95]"/>
      <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
      <p className="text-[#4C1D95] font-medium mt-1">
        {type === "experience" ? item.company : item.school}</p>
      <p className="text-sm text-gray-500 mt-1">{type === "experience" ? item.period : item.year}</p>
      <p className="text-gray-600 leading-relaxed mt-3">{item.description}</p>
    </motion.div>
  );
};


export default function EducationExperience() {

  return (
    <section id="experience" className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30,}} whileInView={{ opacity: 1, y: 0,}} viewport={{ once: true,}}
          transition={{ duration: 0.7,}} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">My Journey</h2>
          <div className="w-20 h-1 bg-[#4C1D95] mx-auto mt-4 rounded-full"/>
          <p className="text-gray-600 mt-4">Education & Experience</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14">
          <div>
            <div className="flex items-center gap-3 text-2xl font-bold text-gray-900 mb-8">
              <FaLaptopCode className="text-[#4C1D95]"/>Experience
            </div>
            <div className="border-l-2 border-[#4C1D95]">
              {experienceData.map((item,index)=>(
                <TimelineItem key={index} item={item} type="experience" index={index}/>))}
            </div>
          </div>

    <div>
      <div className="flex items-center gap-3 text-2xl font-bold text-gray-900 mb-8">
              <FaGraduationCap className="text-[#4C1D95]"/>Education
      </div>
      <div className="border-l-2 border-[#4C1D95]">
              {educationData.map((item,index)=>(
                <TimelineItem key={index} item={item} type="education" index={index}/>))}
      </div>
    </div>
</div>
</div>
</section>

  );
}