import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";
import { motion } from "framer-motion";

export default function Footer() {
  return (
  <footer className="bg-white border-t border-gray-200 overflow-x-hidden">
  <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
   
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="min-w-0"
    >
      <h2 className="text-lg font-semibold text-purple-600">Tsedeniya Gashaw</h2>
      <p className="mt-2 text-gray-600">
        Passionate Frontend developer building modern and efficient web applications. 
      </p>
      <div className="flex space-x-4 mt-6 flex-wrap">
        <a href="mailto:tsedeniyagashaw672@gmail.com" 
          className="text-gray-500 hover:text-purple-600"
          target="_blank"
        >
          <FaEnvelope size={20} />
        </a>
        <a href="https://www.linkedin.com/in/tsedeniyagashaw?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          className="text-gray-500 hover:text-purple-600"
        >
          <FaLinkedin size={20} />
        </a>
        <a href="https://github.com/Tsedeniyagashaw" 
          className="text-gray-500 hover:text-purple-600"
        >
          <FaGithub size={20} />
        </a>
        <a href="https://t.me/tsedeniya_g" target="_blank" 
          className="text-gray-500 hover:text-purple-600"
        >
          <FaPaperPlane size={20} />
        </a>
      </div>
    </motion.div>

 
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="min-w-0"
    >
      <h3 className="text-lg font-semibold text-gray-800">Quick Links</h3>
      <ul className="mt-4 space-y-2 text-gray-600">
        <li><a href="#home" className="hover:text-purple-600">Home</a></li>
        <li><a href="#portfolio" className="hover:text-purple-600">Portfolio</a></li>
        <li><a href="#about" className="hover:text-purple-600">About Me</a></li>
        <li><a href="#skills" className="hover:text-purple-600">Skills</a></li>
        <li><a href="#education" className="hover:text-purple-600">Education</a></li>
        <li><a href="#contact" className="hover:text-purple-600">Contact</a></li>
      </ul>
    </motion.div>


    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="min-w-0"
    >
      <h3 className="text-lg font-semibold text-gray-800">Contact</h3>
      <ul className="mt-4 space-y-2 text-gray-600 break-words">
        <li className="flex items-center space-x-2">
          <MdEmail className="text-purple-600" />
          <span className="break-all">tsedeniyagashaw672@gmail.com</span>
        </li>
        <li className="flex items-center space-x-2">
          <MdPhone className="text-purple-600" />
          <span>+251 904 0821 73</span>
        </li>
      </ul>
    </motion.div>
  </div>


  <div className="border-t border-gray-200 mt-8">
    <div className="max-w-6xl mx-auto px-6 py-6 text-center text-gray-500 text-sm">
      <p>Tsedeniya Gashaw</p>
    </div>
  </div>
</footer>

  );
}
