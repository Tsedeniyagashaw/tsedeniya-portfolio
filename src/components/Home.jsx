import { motion } from 'framer-motion';
import profile from '../assets/profileR-removebg-preview-removebg-preview (1).png';

function Home() {
  return (
    <div id='home' className="bg-gray-100 min-h-screen flex items-center justify-center px-6 md:px-16 py-10">
      <div className="max-w-7xl flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">
             <motion.div
          className="w-full md:w-2/3 text-center md:text-left space-y-3 md:space-y-4"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 1, delay: 0.2 }}
        >
          <p className="text-lg md:text-xl text-gray-700 leading-snug tracking-tight">
            Hey, I am Tsedeniya
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-normal w-full">
            I <span className="text-purple-700">develop</span> intuitive web experiences.
          </h1>

          <p className="text-base md:text-lg text-gray-600 leading-relaxed tracking-normal">
            A developer who bridges the gap between beautiful visuals and functional, clean code.
          </p>

          <div className="space-x-4 mt-6">
            <button className="px-6 py-2 md:px-8 md:py-3 rounded-md bg-purple-500 text-white border-2 border-purple-500 hover:bg-transparent hover:text-purple-500 transition-all">
              <a href="#contact">Get in Touch</a>
            </button>

            <button className="px-6 py-2 md:px-8 md:py-3 border-2 border-purple-500 text-purple-500 rounded-md hover:bg-purple-500 hover:text-white transition-all">
              <a href="#about">Learn More</a>
            </button>
          </div>
        </motion.div>

     
        <motion.div
          className="relative w-full md:w-1/3 flex justify-center mt-8 md:mt-0"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }} 
          viewport={{ once: true }} 
          transition={{ duration: 1, delay: 0.5 }} 
        >
          <img
            src={profile}
            alt="profile"
            className="z-10 w-3/4 md:w-full h-auto rounded-xl shadow-lg"
          />
        </motion.div>

        
   

      </div>
    </div>
  );
}

export default Home;
