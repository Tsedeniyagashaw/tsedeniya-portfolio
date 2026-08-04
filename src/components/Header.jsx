import { useState,useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
    const [showHeader, setShowHeader] = useState(true);
    const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // scrolling down
        setShowHeader(false);
      } else {
        // scrolling up
        setShowHeader(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = [
    // { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 bg-white/80   ${showHeader ? "translate-y-0" : "-translate-y-full"} backdrop-blur-xl border-b border-gray-200`}>
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        <ScrollLink  to="home" smooth duration={500}  className="cursor-pointer select-none">
          <h6 className="logo-font text-xl font-small tracking-tight text-[#4C1D95]">
     
            Tsedeniya Gashaw
      
          </h6>
        </ScrollLink>

        <nav className="hidden lg:flex items-center gap-8">

          {navItems.map((item) => (
             <ScrollLink
  key={item.id}
  to={item.id}
  spy
  smooth
  duration={500}
  offset={-80}
  onSetActive={() => setActiveSection(item.id)}
>
  <div className="flex cursor-pointer  flex-col items-center gap-1">
   <span
  className={`
    transition-colors duration-300
    ${
      activeSection === item.id
        ? "text-[#4C1D95]"
        : "text-gray-700 hover:text-purple-800"
    }
  `}
>
  {item.label}
</span>

    <span
      className={`w-1.5 h-1.5 rounded-full transition-all ${
        activeSection === item.id
          ? "bg-[#4C1D95]"
          : "bg-transparent"
      }`}
    />
  </div>
</ScrollLink>
          ))}
        </nav>


       <a href="/resume" target="_blank" rel="noopener noreferrer"
  className="hidden lg:flex items-center gap-2 px-5 py-2.5 rounded-lg hover:border hover:border-[#4C1D95] hover:text-[#4C1D95] hover:bg-white
    font-medium bg-[#4C1D95] text-white transition-all duration-300">
  Resume
  <HiArrowUpRight className="text-md font-bold" />
</a>

        <button  onClick={() => setMenuOpen(!menuOpen)}  className="lg:hidden text-2xl text-gray-800">
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
</div>

      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-[500px]" : "max-h-0"}`}>
        <div className="border-t border-gray-200 bg-white px-6 py-6">
          <div className="flex flex-col gap-6">

            {navItems.map((item) => (
              <ScrollLink  key={item.id} to={item.id} spy smooth duration={500} offset={-80} onClick={closeMenu} activeClass="text-[#4C1D95]"
                className="cursor-pointer text-gray-700 hover:text-[#4C1D95] transition font-medium">
                {item.label}
              </ScrollLink>
            ))}

            <a href="/resume" target="_blank" rel="noopener noreferrer" onClick={closeMenu}
              className="flex items-center gap-2 font-medium text-gray-900 hover:text-[#4C1D95] transition">
              Resume
              <HiArrowUpRight />
            </a>

          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;