import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaLinkedinIn, FaPaperPlane } from "react-icons/fa";
import profile from "/profile2.webp";

function Home() {
  return (
    <section id="about" className="bg-gray-10 min-h-screen flex items-center justify-center px-6 md:px-16 pt-10">
      <div className="max-w-6xl w-full flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
        <motion.div className="w-full md:w-2/3 text-center p-6 md:text-left space-y-5" initial={{ opacity: 0, x: -50 }}
         animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>      
               {/* Name & Title */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
  >
    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#0a192f]">
      Tsedeniya Gashaw
    </h1>

    <h2 className="mt-3 text-2xl md:text-4xl font-semibold text-[#4C1D95]">
      Frontend Developer
    </h2>

    <div className="w-20 h-1 bg-[#4C1D95] rounded-full mt-5 mx-auto md:mx-0"></div>
  </motion.div>
            <div className=" max-w-2xl mx-auto space-y-4 text-gray-600 leading-relaxed text-justify">
  <p> I'm a Computer Science graduate passionate about crafting 
    responsive, accessible, and user-friendly web applications 
    that make a real impact.
    Currently diving deeper into backend development to become 
    a well-rounded full-stack engineer. </p>
</div>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-4 pt-4">
            <a  href="#projects"
              className="px-7 py-3 rounded-lg bg-[#4C1D95] text-white hover:bg-[#6D28D9] transition-all duration-300 shadow-sm">
              View Projects</a>
            <a href="#contact"
              className="px-7 py-3 rounded-lg border border-[#4C1D95] text-[#4C1D95] hover:bg-[#4C1D95] hover:text-white transition-all  duration-300">
              Contact Me</a>
          </div>


          {/* Social Links */}
           <motion.div
    className="flex justify-center md:justify-start gap-4 pt-2"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.6 }}
  >
    <a
      href="mailto:tsedeniyagashaw672@gmail.com"
      target="_blank"
      rel="noopener noreferrer"
      className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-[#4C1D95] hover:text-white hover:border-[#4C1D95]  transition-all duration-300"
    >
      <FaEnvelope size={18} />
    </a>

    <a
      href="https://www.linkedin.com/in/tsedeniyagashaw"
      target="_blank"
      rel="noopener noreferrer"
      className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-[#4C1D95] hover:text-white hover:border-[#4C1D95]  transition-all duration-300"
    >
      <FaLinkedinIn size={18} />
    </a>

    <a
      href="https://github.com/Tsedeniyagashaw"
      target="_blank"
      rel="noopener noreferrer"
      className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-[#4C1D95] hover:text-white hover:border-[#4C1D95]  transition-all duration-300"
    >
      <FaGithub size={18} />
    </a>

    <a
      href="https://t.me/tsedeniya_g"
      target="_blank"
      rel="noopener noreferrer"
      className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-[#4C1D95] hover:text-white hover:border-[#4C1D95]  transition-all duration-300"
    >
      <FaPaperPlane size={18} />
    </a>
  </motion.div>


        </motion.div>



        {/* Image */}
        <motion.div
          className="hidden md:block relative w-full md:w-1/3 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >

          {/* Soft background */}
          <div
            className="
              absolute
              w-72
              h-72
              rounded-full
              bg-purple-200
              blur-3xl
              opacity-50
            "
          ></div>


<div className="group relative w-3/4 md:w-full">

  {/* Animated Border */}
  <svg
    className="
      absolute
      // -inset-3
      w-[calc(100%+24px)]
      h-[calc(100%+24px)]
      pointer-events-none
    "
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
  >
    <rect
      x="1"
      y="1"
      width="98"
      height="98"
      rx="2"
      fill="none"
      stroke="#4C1D95"
      strokeWidth=".3"
      strokeDasharray="400"
      strokeDashoffset="400"
    />
  </svg>


<img
  src={profile}
  alt="Tsedeniya"
  className="
    relative
    z-10
    
    rotate-2
    transition-transform
    duration-500
    group-hover:rotate-0
  "
/>

</div>
        </motion.div>

      </div>
    </section>
  );
}

export default Home;