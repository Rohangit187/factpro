
import React from "react";
import {
  FaArrowRight,
  FaCheck,
  FaChartLine,
  FaHandshake,
  FaLightbulb,
  FaShieldAlt,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Aboutus = () => {
  const expertise = [
    "Corporate Consulting",
    "Bookkeeping & Outsourcing",
    "Business Advisory",
    "Domestic & International Taxation",
    "Secretarial Services",
    "HR & Payroll Management",
  ];

  const highlights = [
    {
      icon: FaChartLine,
      number: "06",
      title: "Core Service Areas",
      description: "Comprehensive business solutions",
    },
    {
      icon: FaHandshake,
      number: "360°",
      title: "Business Perspective",
      description: "A holistic approach to business needs",
    },
    {
      icon: FaShieldAlt,
      number: "100%",
      title: "Commitment",
      description: "Integrity and transparency in our approach",
    },
  ];

  return (
    <section className="w-full bg-white py-20 sm:py-24 lg:py-28 overflow-hidden">

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14">

        {/* Main About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left Image Section */}
          <div className="relative">

            <div className="relative overflow-hidden bg-gray-100">

              <img
                src="/Burgos-Office.png"
                alt="Factpro India Private Limited - Professional Business Consulting"
                className="w-full h-[380px] sm:h-[480px] lg:h-[590px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#142B43]/30 to-transparent"></div>

            </div>

            {/* Floating Brand Card */}
            <div className="absolute -bottom-8 right-0 sm:-right-5 bg-[#142B43] text-white p-6 sm:p-8 max-w-[260px] shadow-xl">

              <p className="text-[#91C83E] text-xs font-bold uppercase tracking-[2px] mb-3">
                Our Philosophy
              </p>

              <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                Driven by
                <span className="block text-[#91C83E] mt-1">
                  Integrity.
                </span>
                Commitment.
                <span className="block">Intelligence.</span>
              </h3>

            </div>

            {/* Decorative Element */}
            <div className="absolute -top-5 -left-5 w-24 h-24 border-t-[5px] border-l-[5px] border-[#91C83E] -z-0"></div>

          </div>

          {/* Right Content */}
          <div className="pt-4 lg:pt-0">

            {/* Section Label */}
            <div className="flex items-center gap-3 mb-6">

              <span className="w-10 h-[2px] bg-[#91C83E]"></span>

              <p className="text-[#79AD31] text-xs sm:text-sm font-bold uppercase tracking-[2.5px]">
                About Factpro
              </p>

            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#142B43] leading-[1.18] tracking-tight mb-7">

              Empowering Businesses Through

              <span className="block text-[#86B83B] mt-2">
                Financial Expertise.
              </span>

            </h2>

            {/* Description */}
            <p className="text-gray-600 text-base sm:text-lg leading-8 mb-5">
              Factpro India Private Limited is a business services
              entity providing comprehensive solutions in accounting,
              management reporting, management consulting and
              Virtual CFO services.
            </p>

            <p className="text-gray-600 text-base leading-8 mb-8">
              Formed by a group of professionals with relevant
              experience in accounting, consulting and advisory
              services, Factpro focuses on understanding business
              requirements and delivering practical, value-added
              solutions.
            </p>

            <p className="text-gray-600 text-base leading-8 mb-9">
              Our approach combines professional expertise,
              technology, innovation and transparency to help
              clients improve business processes and achieve
              their objectives.
            </p>

            {/* Expertise Heading */}
            <h3 className="text-lg sm:text-xl font-bold text-[#142B43] mb-5">
              Our Areas of Expertise
            </h3>

            {/* Expertise Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">

              {expertise.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 group"
                >

                  <span className="w-5 h-5 mt-0.5 shrink-0 flex items-center justify-center bg-[#91C83E]/15 text-[#78A932] rounded-full">
                    <FaCheck className="text-[10px]" />
                  </span>

                  <span className="text-sm sm:text-[15px] font-medium text-[#34465A] group-hover:text-[#83B83B] transition-colors duration-300">
                    {item}
                  </span>

                </div>
              ))}

            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap items-center gap-6">

              <NavLink
                to="/about"
                className="group inline-flex items-center gap-4 bg-[#142B43] hover:bg-[#91C83E] text-white hover:text-[#142B43] px-7 py-4 text-sm font-bold transition-all duration-300"
              >

                Discover Factpro

                <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-300" />

              </NavLink>

              <span className="text-xs text-gray-500 font-medium tracking-wide">
                Professional Business Solutions
              </span>

            </div>

          </div>

        </div>

        {/* Company Highlights */}
        <div className="mt-28 border-y border-gray-200">

          <div className="grid grid-cols-1 sm:grid-cols-3">

            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`group px-7 py-10 sm:py-12 hover:bg-[#F7F9F5] transition-colors duration-300 ${
                    index !== 2
                      ? "border-b sm:border-b-0 sm:border-r border-gray-200"
                      : ""
                  }`}
                >

                  <div className="flex items-center justify-between mb-7">

                    <div className="w-12 h-12 flex items-center justify-center bg-[#91C83E]/15 text-[#82B437] text-xl group-hover:bg-[#91C83E] group-hover:text-white transition-all duration-300">
                      <Icon />
                    </div>

                    <span className="text-4xl sm:text-5xl font-bold text-[#142B43] tracking-tight">
                      {item.number}
                    </span>

                  </div>

                  <h3 className="text-lg font-bold text-[#142B43] mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 leading-6">
                    {item.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

        {/* Bottom Philosophy Section */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          <div>

            <p className="text-[#83B83B] font-bold uppercase tracking-[2px] text-xs mb-4">
              Our Commitment
            </p>

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142B43] leading-tight">
              Focused Expertise.
              <span className="block text-[#86B83B] mt-2">
                Meaningful Business Value.
              </span>
            </h3>

          </div>

          <div>

            <p className="text-gray-600 text-base sm:text-lg leading-8">
              We believe in building lasting client relationships
              through independent thinking, collaborative working,
              cost-effective solutions and a commitment to
              professional excellence.
            </p>

            <NavLink
              to="/contact"
              className="inline-flex items-center gap-3 mt-7 text-[#142B43] font-bold text-sm border-b-2 border-[#91C83E] pb-2 hover:text-[#83B83B] transition-colors"
            >
              Start a Conversation
              <FaArrowRight className="text-xs" />
            </NavLink>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Aboutus;
