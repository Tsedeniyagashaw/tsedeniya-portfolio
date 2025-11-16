import React from 'react';
import profile from '../assets/profile-removebg-preview (1).png';
import { FaLinkedin, FaGithub, FaEnvelope,  FaPaperPlane } from "react-icons/fa";
import { motion } from 'framer-motion';

function About() {
  return (
    <div id='about' className="py-12">
      <div className="flex flex-col md:flex-row items-center max-w-7xl mx-auto gap-20">

        <motion.div
          className="w-full md:w-1/3 flex justify-center md:block hidden" 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }} 
          viewport={{ once: true }} 
          transition={{ duration: 1, delay: 0.3 }}
        >
          <img
            src={profile}
            alt="profile"
            className="w-4/5 md:w-full h-auto rounded-xl"
          />
        </motion.div>

        <motion.div
          className="max-w-xl  text-left space-y-4  p-5 md:ml-20 ml-0" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <span className="text-gray-500 uppercase tracking-wide text-sm md:text-base">-About</span>

          <motion.h1
            className="text-3xl md:text-4xl font-bold text-purple-800 font-serif"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            About Me
          </motion.h1>

          <motion.p
            className="text-gray-700 text-md leading-relaxed tracking-wide text-justify"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            I build websites that are easy to use and look clean.
            I enjoy learning new things and finding simple solutions to problems.
            I mainly work on the front-end, and I’m currently building my skills in back-end development.
            I like understanding how things work behind the scenes and improving them step by step to make the whole system better.
          </motion.p>

          <div className="flex space-x-4 mt-6">
            <a href="mailto:tsedeniyagashaw672@gmail.com" 
               className="text-gray-500 hover:text-purple-600"
                target="_blank"
            >
              <FaEnvelope size={30} />
            </a>
            <a href="https://www.linkedin.com/in/tsedeniyagashaw" target="_blank" className="text-gray-500 hover:text-purple-600">
              <FaLinkedin size={30} />
            </a>
            <a href="https://github.com/Tsedeniyagashaw" target="_blank" className="text-gray-500 hover:text-purple-600">
              <FaGithub size={30} />
            </a>

              <a href="https://t.me/tsedeniya_g" target="_blank" className="text-gray-500 hover:text-purple-600">
              <FaPaperPlane size={30} />
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

export default About;
