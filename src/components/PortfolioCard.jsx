import React from "react";
import { FaArrowRight, FaGithub } from "react-icons/fa";

const PortfolioCard = ({ image, title, description, link, github }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl transition-shadow h-full">
   
      <div className="h-48 w-full overflow-hidden flex-shrink-0">
        <img
          src={image[0]} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-6 flex flex-col flex-1 ">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 flex-1 ">{description}</p>
       <div className="mt-4 flex items-center gap-8">

    <a
      href={github}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center text-purple-600 font-medium hover:underline"
    >
      <FaGithub className="mr-1" /> Code
    </a>
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center text-purple-600 font-medium hover:underline"
  >
   Demo <FaArrowRight className="ml-1 -rotate-45" />
  </a>


  
</div>

      </div>
    </div>
  );
};

export default PortfolioCard;
