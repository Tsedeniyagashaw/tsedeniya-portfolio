import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll"; 
import resumePDF from "../assets/TsedeniyaGashawCV.pdf";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const handleScroll = () => {
    const sections = ["home", "about", "skills", "portfolio", "education", "contact"];
    let currentSection = "";

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= 0 && rect.bottom >= 0) {
          currentSection = section;
        }
      }
    });

    setActiveSection(currentSection);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full shadow-md bg-white z-50">
      <div className="mx-auto flex items-center justify-between py-4 px-6">
        <h1 className="font-bold text-3xl md:text-4xl text-purple-700">TG</h1>

        <nav className="hidden md:flex">
          <ul className="flex gap-8 items-center text-gray-700 font-medium">
            {["home", "about", "skills", "portfolio", "education", "contact"].map((section) => (
              <li key={section}>
                <ScrollLink
                  to={section}
                  smooth={true}
                  duration={200}
                  offset={-70}  
                  className={`cursor-pointer hover:text-purple-700 ${
                    activeSection === section ? "text-purple-700" : ""
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <a
            href={resumePDF}
            download="Tsedeniya_Gashaw_Resume.pdf"
            className="border-2 border-purple-500 text-purple-700 px-4 py-2 rounded-md hover:bg-purple-500 hover:text-white transition"
          >
            Resume
          </a>
        </div>

 
        <button
          className="md:hidden text-2xl text-purple-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-md overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4 py-6 px-6 text-gray-700 font-medium">
          {["home", "about", "skills", "portfolio", "education", "contact"].map((section) => (
            <li key={section}>
              <ScrollLink
                to={section}
                smooth={true}
                duration={600}
                offset={-70}
                onClick={closeMenu}
                className={`cursor-pointer hover:text-purple-700 ${
                  activeSection === section ? "text-purple-700" : ""
                }`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </ScrollLink>
            </li>
          ))}
          <li>
            <a
              href={resumePDF}
              download="Tsedeniya_Gashaw_Resume.pdf"
              className="block text-center border-2 border-purple-500 text-purple-700 px-4 py-2 rounded-md hover:bg-purple-500 hover:text-white transition"
              onClick={closeMenu}
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
