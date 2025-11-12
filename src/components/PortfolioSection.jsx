import React from "react";
import { motion } from "framer-motion";
import PortfolioCard from "./PortfolioCard";
import apple from '../assets/apple-react-desktop.1e04383b9985a4edd427.png';
import netflix from '../assets/netflix-react-desktop.42562debe273c27343a3.png';
import netflixR from '../assets/netflix-react-desktop.42562debe273c27343a3.png';
import portfolio from '../assets/Screenshot (444).png';
import travel from '../assets/travelwebsite.png';
import foodfinder from '../assets/foodfinder.png';
import shop from '../assets/shopping.png';
import disney from '../assets/disney.png';
import furniture from '../assets/furniture.png';

const projects = [
  {
    image: [apple],
    title: "Apple Clone (React)",
    description: "A responsive replica of Apple’s website built with React and Bootstrap, integrating Apple’s YouTube API to show the 12 latest videos.",
    link: "https://tsedeniya-sdfghjkl-2345678.netlify.app/",
    github: "https://github.com/Tsedeniyagashaw/Apple-Clone-using-React-"
  },
  {
    image: [netflixR],
    title: "Netflix Clone (React)",
    description: "A dynamic recreation of Netflix Ethiopia’s UI using React and Bootstrap, demonstrating state management and responsive design.",
    link: "https://dfg-9876-ghcfkuhjbhb.netlify.app/",
    github: "https://github.com/Tsedeniyagashaw/Netflix-Clone-by-React-"
  },
  {
    image: [travel],
    title: "Travel Website",
    description: "A responsive travel website UI built with React and Tailwind CSS, optimized for desktop and mobile devices.",
    link: "https://travel-website-topaz-kappa.vercel.app/",
    github: "https://github.com/Tsedeniyagashaw/travel-website"
  },
  {
    image: [foodfinder],
    title: "Food Finder",
    description: "A responsive food finder built with React and Tailwind CSS. Users can search foods by name and browse by category using API data.",
    link: "https://foodie-finder-steel.vercel.app/",
    github: "https://github.com/Tsedeniyagashaw/foodie_finder"
  },
  {
    image: [portfolio],
    title: "Portfolio Website",
    description: "A personal portfolio built with React and Tailwind CSS to showcase projects, skills, and experience.",
    link: "#",
    github: "#"
  },
  {
    image: [netflix],
    title: "Netflix Clone (Bootstrap)",
    description: "A front-end clone of Netflix Ethiopia’s page built with Bootstrap, HTML, and jQuery, demonstrating responsive design and visual accuracy.",
    link: "https://dfg-9876-ghcfkuhjbhb.netlify.app/",
    github: "https://github.com/Tsedeniyagashaw/Netflix-Clone-using-Bootstrap"
  },
{
  image: [shop],
  title: "NextJS E-commerce Platform",
  description: "A modern, fully responsive e-commerce website built with NextJS and TailwindCSS, featuring a seamless shopping experience.",
  link: "https://shopping-website-gb64.vercel.app/",
  github: "https://github.com/Tsedeniyagashaw/shopping_website"
},

{
  image: [furniture],
  title: "React Furniture Store",
  description: "A sleek and responsive furniture website built with React and TailwindCSS, showcasing products with an intuitive user interface.",
  link: "https://furniture-mu-nine.vercel.app/",
  github: "https://github.com/Tsedeniyagashaw/furniture"
},

{
  image: [disney],
  title: "Disney+ Website Clone",
  description: "A faithful clone of Disney’s official website, built with React and TailwindCSS, demonstrating responsive design and dynamic content layout.",
  link: "https://disney-clone-black.vercel.app/",
  github: "https://github.com/Tsedeniyagashaw/disney_clone"
},

];


const PortfolioSection = () => {
  return (
    <motion.section
      id="portfolio"
      className="py-16 bg-gray-100"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <div>
            <p className="text-gray-500">Recent Projects</p>
            <h2 className="text-3xl font-bold">My Portfolio</h2>
          </div>
          <a
            href="https://github.com/Tsedeniyagashaw"
            target="_blank"
            className="px-6 py-2 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition"
          >
            Visit My Github
          </a>
        </div>

        <motion.div
     className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <PortfolioCard {...project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default PortfolioSection;
