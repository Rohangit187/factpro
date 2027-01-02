
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaGlobe,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    "Corporate Consulting",
    "Bookkeeping & Outsourcing",
    "Business Advisory",
    "Domestic & International Taxation",
    "Secretarial Services",
    "HR Advisory & Payroll Management",
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Contact Us", path: "/contact" },
  ];

  const usefulLinks = [
    { name: "Privacy Policy", path: "/PrivacyPolicy" },
    { name: "Terms & Conditions", path: "/terms-and-conditions" },
    { name: "Disclaimer", path: "/disclaimer" },
  ];

  return (
    <footer className="bg-[#F5F8F2] text-[#263746] border-t border-[#E4EBDD]">

      {/* Top CTA Section */}
      <div className="bg-[#EAF2E2]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">

            <div className="text-center md:text-left">
              <p className="text-sm font-semibold tracking-widest uppercase text-[#719B36] mb-2">
                Let's Work Together
              </p>

              <h2 className="text-2xl md:text-3xl font-bold text-[#172D45]">
                Have a Business Challenge?
              </h2>

              <p className="text-sm text-gray-600 mt-2">
                Connect with our team for professional business solutions.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#172D45] text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-[#91C83E] hover:text-[#172D45] transition-all duration-300 shadow-sm"
            >
              Get In Touch
              <FaArrowRight />
            </Link>

          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-14 pb-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

          {/* Company Information - Text Branding */}
          <div>

            <Link to="/" className="inline-flex flex-col mb-6">
              <span className="text-3xl font-extrabold text-[#172D45] tracking-tight leading-none">
                FACT<span className="text-[#91C83E]">PRO</span>
              </span>

              <span className="text-[10px] font-semibold tracking-[1.8px] uppercase text-gray-500 mt-2">
                INDIA PRIVATE LIMITED
              </span>
            </Link>

            <p className="text-sm leading-7 text-gray-600">
              Factpro India Private Limited provides professional
              accounting, management reporting, business consulting
              and Virtual CFO services. We focus on delivering
              value-added solutions through professional expertise,
              technology and a client-focused approach.
            </p>

            <div className="mt-6">
              <p className="text-sm font-bold text-[#719B36] leading-6">
                Driven by Integrity
                <br />
                Commitment | Intelligence
              </p>
            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h4 className="text-base font-bold text-[#172D45] mb-7">
              Quick Links
            </h4>

            <div className="w-10 h-1 bg-[#91C83E] rounded-full mb-6" />

            <ul className="space-y-4 text-sm text-gray-600">

              {quickLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="group flex items-center gap-3 hover:text-[#719B36] transition duration-300"
                  >
                    <FaArrowRight className="text-[10px] text-[#91C83E] group-hover:translate-x-1 transition-transform" />
                    {item.name}
                  </Link>
                </li>
              ))}

            </ul>

            <h4 className="text-base font-bold text-[#172D45] mt-9 mb-5">
              Useful Links
            </h4>

            <ul className="space-y-4 text-sm text-gray-600">

              {usefulLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="group flex items-center gap-3 hover:text-[#719B36] transition duration-300"
                  >
                    <FaArrowRight className="text-[10px] text-[#91C83E] group-hover:translate-x-1 transition-transform" />
                    {item.name}
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* Our Services */}
          <div>

            <h4 className="text-base font-bold text-[#172D45] mb-7">
              Our Services
            </h4>

            <div className="w-10 h-1 bg-[#91C83E] rounded-full mb-6" />

            <ul className="space-y-4 text-sm text-gray-600">

              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to="/services"
                    className="group flex items-start gap-3 hover:text-[#719B36] transition duration-300"
                  >
                    <FaArrowRight className="text-[10px] text-[#91C83E] mt-1.5 shrink-0 group-hover:translate-x-1 transition-transform" />
                    <span>{service}</span>
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* Contact Information */}
          <div>

            <h4 className="text-base font-bold text-[#172D45] mb-7">
              Contact Information
            </h4>

            <div className="w-10 h-1 bg-[#91C83E] rounded-full mb-6" />

            <ul className="space-y-6 text-sm text-gray-600">

              {/* Address */}
              <li className="flex gap-4 items-start">

                <div className="w-10 h-10 rounded-xl bg-[#EAF2E2] flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt className="text-[#719B36]" />
                </div>

                <span className="leading-7">
                  P. No: 46, 1-10-68/8,
                  F. No: 102, Alamelu Heights,
                  St. No: 3, Chikoti Gardens,
                  Begumpet, Hyderabad – 500016.
                </span>

              </li>

              {/* Phone */}
              <li className="flex gap-4 items-center">

                <div className="w-10 h-10 rounded-xl bg-[#EAF2E2] flex items-center justify-center shrink-0">
                  <FaPhoneAlt className="text-[#719B36]" />
                </div>

                <a
                  href="tel:04040064798"
                  className="hover:text-[#719B36] transition"
                >
                  040-4006 4798
                </a>

              </li>

              {/* Email */}
              <li className="flex gap-4 items-center">

                <div className="w-10 h-10 rounded-xl bg-[#EAF2E2] flex items-center justify-center shrink-0">
                  <FaEnvelope className="text-[#719B36]" />
                </div>

                <a
                  href="mailto:info@factpro.in"
                  className="hover:text-[#719B36] transition break-all"
                >
                  info@factpro.in
                </a>

              </li>

              {/* Website */}
              <li className="flex gap-4 items-center">

                <div className="w-10 h-10 rounded-xl bg-[#EAF2E2] flex items-center justify-center shrink-0">
                  <FaGlobe className="text-[#719B36]" />
                </div>

                <a
                  href="https://www.factpro.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#719B36] transition break-all"
                >
                  www.factpro.in
                </a>

              </li>

            </ul>

          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 pt-7 border-t border-[#DDE5D7]">

          <div className="flex flex-col md:flex-row justify-between items-center gap-5">

            <p className="text-sm text-gray-500 text-center md:text-left">
              © {currentYear} Factpro India Private Limited.
              All Rights Reserved.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-gray-500">

              <Link
                to="/PrivacyPolicy"
                className="hover:text-[#719B36] transition"
              >
                Privacy Policy
              </Link>

              <span className="text-gray-300">|</span>

              <Link
                to="/terms-and-conditions"
                className="hover:text-[#719B36] transition"
              >
                Terms & Conditions
              </Link>

              <span className="text-gray-300">|</span>

              <Link
                to="/disclaimer"
                className="hover:text-[#719B36] transition"
              >
                Disclaimer
              </Link>

            </div>

          </div>

          <p className="mt-5 text-xs text-gray-400 text-center">
            Driven by Integrity | Commitment | Intelligence
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
