import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PortfolioCard from "./PortfolioCard";
import apple from '/apple-react-desktop.1e04383b9985a4edd427.webp';
import netflix from '/netflix-react-desktop.42562debe273c27343a3.webp';
import netflixR from '/netflix-react-desktop.42562debe273c27343a3.webp';
import portfolio from '/Screenshot (633).webp';
import travel from '/travelwebsite.webp';
import foodfinder from '/foodfinder.webp';
import shop from '/shopping.webp';
import disney from '/disney.webp';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import furniture from '/furniture.webp';

const projects = [
  {
    image: apple,
    title: "Apple Clone",
    category: "Frontend Project",
    description:
      "A responsive recreation of Apple's website built with React and Bootstrap, integrating YouTube API to display the latest Apple videos.",
    features: [
      "Recreated Apple-inspired landing pages",
      "Integrated YouTube API for video content",
      "Built reusable React components",
      "Implemented responsive layouts",
    ],
    technologies: [
      "React",
      "Bootstrap",
      "API",
    ],
    link: "https://tsedeniya-sdfghjkl-2345678.netlify.app/",
    github:
      "https://github.com/Tsedeniyagashaw/Apple-Clone-using-React-",
  },

  {
    image: netflixR,
    title: "Netflix Clone",
    category: "Frontend Project",
    description:
      "A Netflix Ethiopia UI recreation built with React and Bootstrap, demonstrating responsive design and dynamic user interfaces.",
    features: [
      "Created Netflix-style browsing interface",
      "Designed reusable movie sections",
      "Implemented responsive layouts",
      "Built dynamic UI components with React",
    ],
    technologies: [
      "React",
      "Bootstrap",
      "JavaScript",
    ],
    link: "https://dfg-9876-ghcfkuhjbhb.netlify.app/",
    github:
      "https://github.com/Tsedeniyagashaw/Netflix-Clone-by-React-",
  },

  {
    image: travel,
    title: "Travel Website",
    category: "Frontend Project",
    description:
      "A modern responsive travel website built with React and Tailwind CSS, optimized for desktop and mobile experiences.",
    features: [
      "Designed modern travel landing pages",
      "Created destination showcase sections",
      "Implemented responsive navigation",
      "Built reusable UI components",
    ],
    technologies: [
      "React",
      "Tailwind CSS",
    ],
    link:
      "https://travel-website-topaz-kappa.vercel.app/",
    github:
      "https://github.com/Tsedeniyagashaw/travel-website",
  },

  {
    image: foodfinder,
    title: "Food Finder",
    category: "Frontend Project",
    description:
      "A food discovery application that allows users to search meals by name and explore categories using API data.",
    features: [
      "Search meals by name",
      "Browse meals by categories",
      "Fetch dynamic data from API",
      "Display meal information interactively",
    ],
    technologies: [
      "React",
      "Tailwind CSS",
      "API",
    ],
    link:
      "https://foodie-finder-steel.vercel.app/",
    github:
      "https://github.com/Tsedeniyagashaw/foodie_finder",
  },

  {
    image: portfolio,
    title: "Portfolio Website",
    category: "Personal Project",
    description:
      "A personal developer portfolio built with React and Tailwind CSS to showcase projects, skills, and experience.",
    features: [
      "Showcases projects and technical skills",
      "Built animated sections with Framer Motion",
      "Implemented responsive portfolio layout",
      "Created interactive project carousel",
    ],
    technologies: [
      "React",
      "Tailwind CSS",
      "Framer Motion",
    ],
    link: "#",
    github: "#",
  },

  {
    image: netflix,
    title: "Netflix Clone ",
    category: "Frontend Project",
    description:
      "A frontend recreation of Netflix Ethiopia's landing page using HTML, Bootstrap, and jQuery with responsive layouts.",
    features: [
      "Recreated Netflix landing page design",
      "Built responsive sections with Bootstrap",
      "Added interactive elements using jQuery",
      "Structured pages with reusable styles",
    ],
    technologies: [
      "HTML",
      "Bootstrap",
      "jQuery",
    ],
    link:
      "https://dfg-9876-ghcfkuhjbhb.netlify.app/",
    github:
      "https://github.com/Tsedeniyagashaw/Netflix-Clone-using-Bootstrap",
  },

  {
    image: shop,
    title: "Next.js E-Commerce Platform",
    category: "Frontend Project",
    description:
      "A modern responsive ecommerce platform built with Next.js and Tailwind CSS, focusing on clean UI and shopping experience.",
    features: [
      "Created product browsing interface",
      "Designed modern ecommerce layouts",
      "Built reusable product components",
      "Optimized UI with Next.js structure",
    ],
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
    ],
    link:
      "https://shopping-website-gb64.vercel.app/",
    github:
      "https://github.com/Tsedeniyagashaw/shopping_website",
  },

  {
    image: furniture,
    title: "Furniture Store",
    category: "Frontend Project",
    description:
      "A sleek furniture shopping interface built with React and Tailwind CSS featuring modern product layouts.",
    features: [
      "Designed furniture product showcase",
      "Created clean shopping interface",
      "Built reusable product cards",
      "Implemented responsive design",
    ],
    technologies: [
      "React",
      "Tailwind CSS",
    ],
    link:
      "https://furniture-mu-nine.vercel.app/",
    github:
      "https://github.com/Tsedeniyagashaw/furniture",
  },

  {
    image: disney,
    title: "Disney+ Clone",
    category: "Frontend Project",
    description:
      "A recreation of Disney's website using React and Tailwind CSS with responsive layouts and modern UI components.",
    features: [
      "Recreated Disney+ inspired interface",
      "Built hero and content sections",
      "Implemented reusable React components",
      "Created responsive layouts",
    ],
    technologies: [
      "React",
      "Tailwind CSS",
    ],
    link:
      "https://disney-clone-black.vercel.app/",
    github:
      "https://github.com/Tsedeniyagashaw/disney_clone",
  },
];

function PortfolioSection() {
  const [currentProject,setCurrentProject] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused,setPaused] = useState(false);
  

  const nextProject = () => {
  setDirection(1);
  setCurrentProject((prev)=> 
    prev === projects.length - 1 ? 0 : prev + 1
  );
};

const previousProject = () => {
  setDirection(-1);
  setCurrentProject((prev)=> 
    prev === 0 ? projects.length - 1 : prev - 1
  );
};


  useEffect(()=>{
    if(paused) return;

    const timer=setInterval(()=>{ nextProject();},8000);
    return ()=>clearInterval(timer); },[paused]);

return (
    <section id="projects" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
       <div className="text-center mb-7">
         <h2 className="text-3xl md:text-4xl font-bold text-gray-900">My Projects</h2>
           <div className="w-20 h-1 bg-[#4C1D95] mx-auto mt-4 rounded-full"/>
             <p className="uppercase tracking-[0.25em] text-sm text-gray-500 mt-4">
                     Recent Projects</p>
         </div>

   <div 
  className="relative"
  onMouseEnter={()=>setPaused(true)} 
  onMouseLeave={()=>setPaused(false)}
>
    <div className="flex justify-start items-center mb-3">
        <div  className="flex flex-col items-center gap-3">
        <span className="font-semibold text-gray-700">
        {String(currentProject+1).padStart(2,"0")}
        /
        {String(projects.length).padStart(2,"0")}
        </span>

        <div className=" flex gap-2">
        {
          projects.map((_,index)=>(
          <button key={index} onClick={()=>setCurrentProject(index)}
          className={`w-1 h-1 rounded-full ${currentProject===index ? "bg-[#4C1D95]" : "bg-gray-300"}`}/>
          ))}
  </div>

</div>
</div>

 <button
  onClick={previousProject}
  className="  hidden md:block absolute left-2 md:left-[-60px] top-1/2 -translate-y-1/2 z-10 text-gray-500 text-4xl hover:scale-125 transition-transform duration-300">
  <FiChevronLeft />
</button>
  <AnimatePresence mode="wait">
<motion.div
  key={currentProject}

  drag="x"
  dragConstraints={{ left: 0, right: 0 }}

  onDragEnd={(event, info) => {

    if (info.offset.x < -80) {
      nextProject();
    }

    if (info.offset.x > 80) {
      previousProject();
    }

  }}

  initial={{
    opacity: 0,
    x: direction === 1 ? 80 : -80
  }}

  animate={{
    opacity: 1,
    x: 0
  }}

  exit={{
    opacity: 0,
    x: direction === 1 ? -80 : 80
  }}

  transition={{
    duration: 0.5
  }}

  className="cursor-grab active:cursor-grabbing"
>
  <PortfolioCard {...projects[currentProject]} />
</motion.div>
  </AnimatePresence>
  <button  onClick={nextProject} className="hidden md:block absolute right-2 md:right-[-60px] top-1/2 -translate-y-1/2 z-10 font-small
      text-gray-500 text-4xl hover:scale-125 transition-transform duration-300">
    <FiChevronRight />
  </button>
</div>
  
</div>
</section>

  );

}


export default PortfolioSection;
