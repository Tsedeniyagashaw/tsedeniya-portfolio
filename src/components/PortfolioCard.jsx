import React from "react";
import { FaArrowRight, FaGithub } from "react-icons/fa";

const PortfolioCard = ({image, title, category, description, technologies, link, github, features}) => {
  return (
    <div className="overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-7 items-center">
        <div className="w-full lg:w-3/5 overflow-hidden border border-[#4C1D95] p-2">
          <img src={image} alt={title} className=" w-full h-[180px] lg:h-[420px] object-cover"/>
        </div>

    <div className="w-full lg:w-2/5">
      <p className="text-[#4C1D95] uppercase text-xs font-small tracking-wider">{category}</p>
          <h2 className="text-3xl font-bold mt-1 text-gray-900">{title}</h2>
          <p className="text-gray-600 mt-5 font-small text-sm leading-relaxed">{description}</p>
          <ul className="mt-5 space-y-2">
  {features.map((feature) => (
    <li key={feature}
      className="flex items-start gap-3 text-sm text-gray-700">
      <span className="text-gray-700 mt-1">•</span>
      {feature}
    </li>
  ))}
</ul>

<div className="flex flex-wrap gap-3 mt-6">
  {technologies.map((tech) => (
          <span key={tech} className="px-2 py-1 border  border-gray-200 text-[#4C1D95] text-sm font-medium">{tech}</span>))} </div>
          <div className="flex gap-8 mt-8">
            <a href={github} target="_blank" rel="noopener noreferrer" className="underline flex items-center gap-1 text-gray-700 font-small  hover:opacity-70 transition">
              <FaGithub /> <i>Code</i>  </a>
            <a href={link} target="_blank" rel="noopener noreferrer"
              className="underline flex items-center gap-1 text-gray-700 font-small hover:opacity-70 transition"> <i>Demo</i> 
              <FaArrowRight className="-rotate-45" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioCard;