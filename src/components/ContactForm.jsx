import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  FaTimes,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const formRef = useRef();

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(formRef.current);

    fetch("https://formspree.io/f/xwpkopnl", {
      method: "POST",
      body: form,
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (response.ok) {
          setIsSubmitted(true);

          setTimeout(() => {
            formRef.current.reset();

            setFormData({
              name: "",
              phone: "",
              email: "",
              message: "",
            });

            setIsSubmitted(false);
          }, 3000);
        }
      })
      .catch(() => {
        alert("Error submitting form");
      });
  };

  return (
    <section id="contact" className="bg-gray-100 py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section - Centered */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.25em] text-sm text-gray-500">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-[#0a192f] mt-3">
            Let's Work Together
          </h2>
          <p className="mt-5 text-gray-600 leading-8 max-w-md mx-auto">
            Whether you have a project idea, a job opportunity, or just want
            to connect, I'd love to hear from you.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl p-8 md:p-10 "
          >
            <h3 className="text-2xl font-bold text-[#0a192f] mb-8">
              Send me a Message
            </h3>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-[#4C1D95] focus:border-transparent transition"
                required
              />
              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-[#4C1D95] focus:border-transparent transition"
                  required
                />
                <input
                  type="number"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-[#4C1D95] focus:border-transparent transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>

              <textarea
                name="message"
                rows="5"
                placeholder="Your message..."
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-[#4C1D95] focus:border-transparent transition resize-y"
                required
              />

              <button
                type="submit"
                className="px-8 py-3 rounded-lg bg-[#4C1D95] text-white hover:bg-purple-700 transition-colors duration-300 font-medium"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Info Section - Pushed down with pt-8 or mt-8 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8 mt-8 md:mt-15 lg:mt-30"
          >
            {/* Contact cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-200  hover:border-[#4C1D95]  transition-all duration-300">
                <div className="w-11 h-11 rounded-full bg-purple-100 text-[#4C1D95] flex items-center justify-center flex-shrink-0">
                  <FaEnvelope />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-gray-800 truncate">tsedeniyagashaw672@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-[#4C1D95] transition-all duration-300">
                <div className="w-11 h-11 rounded-full bg-purple-100 text-[#4C1D95] flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-gray-800">Addis Ababa, Ethiopia</p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.linkedin.com/in/tsedeniyagashaw"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-[#4C1D95] hover:text-white hover:border-[#4C1D95] transition-all duration-300"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="https://github.com/Tsedeniyagashaw"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-[#4C1D95] hover:text-white hover:border-[#4C1D95] transition-all duration-300"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://t.me/tsedeniya_g"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-[#4C1D95] hover:text-white hover:border-[#4C1D95] transition-all duration-300"
              >
                <FaPaperPlane size={20} />
              </a> 
                    <a
  href="/resume"
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-flex
    items-center
    gap-2
    px-7
    py-3
    rounded-lg
    border
    border-[#4C1D95]
    text-[#4C1D95]
    font-medium
    transition-all
    duration-300
    hover:bg-[#4C1D95]
    hover:text-white
  
    ml-0
    lg:ml-40
  "
>
  View Resume
  <HiArrowUpRight className="text-lg" />
</a>

            
            </div>

  
          </motion.div>
        </div>
      </div>

      {/* Success Toast */}
      {isSubmitted && (
        <motion.div
          className="fixed top-5 left-1/2 -translate-x-1/2 bg-green-100 text-green-700 px-6 py-4 rounded-lg shadow-lg flex items-center gap-4 z-50 max-w-md w-full mx-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <span className="flex-1">✓ Message sent successfully!</span>
          <button
            onClick={() => setIsSubmitted(false)}
            className="text-green-700 hover:text-green-900 transition-colors flex-shrink-0"
          >
            <FaTimes />
          </button>
        </motion.div>
      )}
    </section>
  );
}