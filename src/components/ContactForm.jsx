import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaTimes } from 'react-icons/fa'; 

export default function ContactForm() {
 
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    topic: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false); 

  const formRef = useRef();
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formActionURL = "https://formspree.io/f/xwpkopnl";

    const form = new FormData(formRef.current);

    fetch(formActionURL, {
      method: 'POST',
      body: form,
      headers: {
        'Accept': 'application/json',
      },
    })
      .then(response => {
        if (response.ok) {
          setIsSubmitted(true);
          setTimeout(() => {
            formRef.current.reset();
            setFormData({
              name: '',
              phone: '',
              email: '',
              message: '',
              topic: ''
            });
            setIsSubmitted(false); 
          }, 3000); 
        } else {
          alert("There was a problem with the submission.");
        }
      })
      .catch(err => {
        console.error(err);
        alert("Error submitting form");
      });
  };


  const closeSuccessMessage = () => {
    setIsSubmitted(false);
  };

  return (
    <div id="contact" className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl p-8 md:p-10">

        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-sm text-gray-500 uppercase tracking-wide">Get In Touch</p>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Contact me</h1>
          <p className="text-gray-500 mt-2">Let's create something amazing together.</p>
        </motion.div>
        {isSubmitted && (
          <motion.div
            className="fixed top-0 left-1/2 transform -translate-x-1/2 w-96 bg-purple-100 text-purple-600 p-4 rounded-md shadow-md z-50 flex justify-between items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-center text-md">Thank you! Your message has been sent successfully.</p>
            <button onClick={closeSuccessMessage} className="text-purple-600 hover:text-purple-800">
              <FaTimes size={20} />
            </button>
          </motion.div>
        )}
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          action="https://formspree.io/f/xwpkopnl"  
          method="POST"
        >

          <motion.div
            className="grid grid-cols-1 gap-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div>
              <label className="block text-gray-700 mb-2">Full name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
                required
              />
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <div>
              <label className="block text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email" 
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Phone number</label>
              <input
                type="number"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
                required
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <label className="block text-gray-700 mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows="5"
              placeholder="Type your message..."
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
              required
            ></textarea>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-center"
          >
            <button
              type="submit"
              className="px-8 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
            >
              Send
            </button>
          </motion.div>
        </motion.form>
      </div>
    </div>
  );
}
