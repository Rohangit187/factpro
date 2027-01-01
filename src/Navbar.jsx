
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Contact Us", path: "/contact" },
  ];

  const linkClass = ({ isActive }) =>
    `relative text-[14px] font-semibold tracking-wide transition-all duration-300
    after:absolute after:left-0 after:-bottom-2 after:h-[2px]
    after:bg-[#91C83E] after:transition-all after:duration-300
    ${
      isActive
        ? "text-[#91C83E] after:w-full"
        : "text-[#172D45] after:w-0 hover:text-[#91C83E] hover:after:w-full"
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-100 shadow-[0_3px_20px_rgba(0,0,0,0.04)]">

      {/* Top Information Bar */}
      <div className="hidden md:block bg-[#142B43] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-2 flex justify-between items-center">
          <p className="text-[11px] tracking-[1.5px] text-gray-300">
            DRIVEN BY INTEGRITY | COMMITMENT | INTELLIGENCE
          </p>

          <a
            href="mailto:info@factpro.in"
            className="text-xs text-gray-200 hover:text-[#91C83E] transition-colors"
          >
            info@factpro.in
          </a>
        </div>
      </div>

      <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">

        <div className="flex h-[82px] items-center justify-between">

          {/* Logo & Company Name */}
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 shrink-0"
          >
            <div className="w-[58px] h-[58px] flex items-center justify-center">
              <img
                src="/Logo1.jpg"
                alt="Factpro India Private Limited Logo"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-xl sm:text-[23px] font-extrabold text-[#172D45] tracking-tight leading-none">
                FACT<span className="text-[#91C83E]">PRO</span>
              </span>

              <span className="text-[9px] sm:text-[10px] font-semibold tracking-[1.5px] uppercase text-gray-500 mt-2">
                INDIA PRIVATE LIMITED
              </span>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-9 xl:gap-11">
            {navLinks.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={linkClass}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <NavLink
              to="/contact"
              className="group inline-flex items-center gap-3 bg-[#91C83E] hover:bg-[#172D45] text-[#172D45] hover:text-white text-[13px] font-bold px-6 py-[14px] transition-all duration-300"
            >
              Let's Talk

              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center w-11 h-11 border border-gray-200 text-[#172D45] hover:bg-[#91C83E] hover:border-[#91C83E] transition-all duration-300"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close Menu" : "Open Menu"}
            aria-expanded={open}
          >
            {open ? (
              <FiX size={24} />
            ) : (
              <FiMenu size={24} />
            )}
          </button>

        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden overflow-hidden bg-white transition-all duration-300 ease-in-out ${
          open
            ? "max-h-[450px] opacity-100 border-t border-gray-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-6 py-6">

          <ul className="flex flex-col">
            {navLinks.map((item, index) => (
              <li
                key={item.name}
                className="border-b border-gray-100"
              >
                <NavLink
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-4 text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-[#91C83E]"
                        : "text-[#172D45] hover:text-[#91C83E]"
                    }`
                  }
                >
                  {item.name}

                  <FaArrowRight className="text-[10px] opacity-50" />
                </NavLink>
              </li>
            ))}
          </ul>

          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-6 flex items-center justify-center gap-3 w-full bg-[#172D45] hover:bg-[#91C83E] hover:text-[#172D45] text-white font-semibold text-sm py-4 transition-all duration-300"
          >
            Let's Talk

            <FaArrowRight className="text-xs" />
          </NavLink>

        </div>
      </div>

    </header>
  );
};

export default Navbar;
