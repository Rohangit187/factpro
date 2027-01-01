
import React from "react";
import {
  FaBuilding,
  FaBookOpen,
  FaChartLine,
  FaGlobe,
  FaFileInvoiceDollar,
  FaUsers,
  FaArrowRight,
  FaCheck,
  FaHandshake,
  FaLightbulb,
  FaShieldAlt,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const services = [
  {
    number: "01",
    title: "Corporate Consulting",
    description:
      "Professional consulting solutions designed to help businesses evaluate operations, improve financial performance and make informed strategic decisions.",
    icon: FaBuilding,
    features: [
      "Business Valuation",
      "Virtual CFO Services",
      "Fixed Assets Management",
      "Inventory Management",
      "Pre-Payment Audit",
      "Financial Modelling",
    ],
  },
  {
    number: "02",
    title: "Bookkeeping & Outsourcing",
    description:
      "Reliable accounting and bookkeeping support that enables businesses to maintain accurate financial records and focus on their core operations.",
    icon: FaBookOpen,
    features: [
      "Accounts Receivable & Payable",
      "Bank Reconciliation",
      "Invoicing Processing",
      "General Ledger Maintenance",
      "Financial Statements",
      "Ageing Reports & Summaries",
    ],
  },
  {
    number: "03",
    title: "Business Advisory",
    description:
      "Strategic business advisory services focused on risk identification, internal controls and improving organizational processes and efficiency.",
    icon: FaChartLine,
    features: [
      "Risk Assessment",
      "SOP Development",
      "Operational Audit",
      "Internal Audit",
      "SOX Compliance",
      "Process Improvement",
    ],
  },
  {
    number: "04",
    title: "Domestic & International Taxation",
    description:
      "Comprehensive taxation consultancy and compliance assistance for businesses and individuals across relevant domestic and international tax matters.",
    icon: FaGlobe,
    features: [
      "Corporate Taxation",
      "GST Registration & Returns",
      "Tax Consultancy",
      "Tax Planning Advisory",
      "Income Tax Returns",
      "ICDS Advisory",
    ],
  },
  {
    number: "05",
    title: "Secretarial Services",
    description:
      "Corporate secretarial and compliance support to assist organizations with statutory requirements, corporate records and governance processes.",
    icon: FaFileInvoiceDollar,
    features: [
      "Company & LLP Formation",
      "Annual Return Filings",
      "Board Meeting Documentation",
      "Statutory Registers",
      "Secretarial Compliance Audit",
      "Corporate Due Diligence",
    ],
  },
  {
    number: "06",
    title: "HR Advisory & Payroll Management",
    description:
      "Professional HR and payroll management support covering workforce planning, recruitment, employee administration and payroll compliance.",
    icon: FaUsers,
    features: [
      "HR Strategy & Policies",
      "Manpower Planning",
      "Recruitment Assistance",
      "Payroll Processing",
      "PF & ESIC Compliance",
      "Employee Management",
    ],
  },
];

const highlights = [
  {
    icon: FaHandshake,
    title: "Client Relationships",
    description:
      "Building healthy, long-term relationships through professional support.",
  },
  {
    icon: FaLightbulb,
    title: "Professional Expertise",
    description:
      "Experienced professionals delivering practical business solutions.",
  },
  {
    icon: FaShieldAlt,
    title: "Independent Approach",
    description:
      "Simple, transparent and independent professional working.",
  },
  {
    icon: FaChartLine,
    title: "Value-Added Services",
    description:
      "Solutions designed around business requirements and objectives.",
  },
];

const Services = () => {
  return (
    <section className="w-full bg-white overflow-hidden">

      {/* ================= HERO SECTION ================= */}
      <div className="relative bg-[#142B43] py-24 sm:py-28 lg:py-32">

        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/factpro-services-hero.jpg"
            alt="Corporate consulting and financial advisory"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#10263D] via-[#142B43]/90 to-[#142B43]/65" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14">

          <div className="max-w-3xl">

            <div className="flex items-center gap-3 mb-7">
              <span className="w-10 h-[2px] bg-[#91C83E]" />

              <span className="text-[#91C83E] text-xs font-bold uppercase tracking-[3px]">
                Our Services
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.12] tracking-tight">
              Expertise That
              <span className="block text-[#91C83E] mt-2">
                Moves Business Forward.
              </span>
            </h1>

            <p className="mt-7 text-base sm:text-lg text-gray-300 leading-8 max-w-2xl">
              From corporate consulting and financial management to
              taxation, business advisory and HR solutions, Factpro
              provides integrated professional services to support
              your business requirements.
            </p>

            <NavLink
              to="/contact"
              className="inline-flex items-center gap-4 mt-9 bg-[#91C83E] text-[#142B43] px-7 py-4 font-bold text-sm hover:bg-white transition-all duration-300 group"
            >
              Discuss Your Requirements

              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
            </NavLink>

          </div>

        </div>

      </div>

      {/* ================= INTRODUCTION ================= */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 pt-24 lg:pt-28">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-end">

          <div>

            <div className="flex items-center gap-3 mb-5">
              <span className="w-9 h-[2px] bg-[#91C83E]" />

              <p className="text-[#82B438] text-xs font-bold uppercase tracking-[2.5px]">
                What We Do
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142B43] leading-tight">
              Comprehensive Solutions.
              <span className="block text-[#83B83B] mt-2">
                One Professional Approach.
              </span>
            </h2>

          </div>

          <p className="text-gray-600 text-base sm:text-lg leading-8 lg:pb-2">
            Factpro brings together professional knowledge,
            experience and technology to provide business
            services across six key areas. Our approach
            focuses on delivering value-added solutions
            aligned with the specific needs of our clients.
          </p>

        </div>

      </div>

      {/* ================= SERVICES GRID ================= */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 py-16 lg:py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group bg-white p-7 sm:p-9 lg:p-10 relative hover:bg-[#F8FAF6] transition-colors duration-300"
              >

                <div className="flex justify-between items-start mb-9">

                  <div className="w-14 h-14 flex items-center justify-center bg-[#EEF5E8] text-[#82B438] text-2xl group-hover:bg-[#91C83E] group-hover:text-[#142B43] transition-all duration-300">
                    <Icon />
                  </div>

                  <span className="text-4xl font-bold text-[#142B43]/10">
                    {service.number}
                  </span>

                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#142B43] leading-snug mb-5 group-hover:text-[#78A932] transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-gray-600 leading-7 mb-8 min-h-[105px]">
                  {service.description}
                </p>

                <div className="border-t border-gray-200 pt-6">

                  <p className="text-xs font-bold text-[#142B43] uppercase tracking-[1.5px] mb-5">
                    Key Capabilities
                  </p>

                  <ul className="space-y-3">

                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-gray-600"
                      >

                        <FaCheck className="text-[#88B83C] text-xs mt-1 shrink-0" />

                        <span>{feature}</span>

                      </li>
                    ))}

                  </ul>

                </div>

                <div className="mt-8 flex items-center gap-3 text-[#142B43] font-bold text-xs uppercase tracking-wider group-hover:text-[#82B438] transition-colors">

                  Professional Services

                  <FaArrowRight className="text-xs group-hover:translate-x-2 transition-transform duration-300" />

                </div>

                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#91C83E] group-hover:w-full transition-all duration-500" />

              </div>
            );
          })}

        </div>

      </div>

      {/* ================= OUR APPROACH ================= */}
      <div className="bg-[#F5F7F4] py-20 lg:py-24">

        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            <div>

              <div className="flex items-center gap-3 mb-6">
                <span className="w-10 h-[2px] bg-[#91C83E]" />

                <p className="text-[#82B438] font-bold text-xs uppercase tracking-[2px]">
                  The Factpro Difference
                </p>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#142B43] font-bold leading-tight">
                More Than Services.
                <span className="block text-[#82B438] mt-2">
                  A Commitment to Value.
                </span>
              </h2>

              <p className="mt-7 text-gray-600 leading-8 text-base sm:text-lg">
                We believe in understanding the unique requirements
                of every client. Our team works with a focus on
                professional independence, transparency, technology
                and long-term relationships.
              </p>

              <NavLink
                to="/about"
                className="inline-flex items-center gap-4 mt-8 text-[#142B43] font-bold text-sm border-b-2 border-[#91C83E] pb-3 hover:text-[#82B438] transition-colors"
              >
                Learn About Factpro

                <FaArrowRight className="text-xs" />
              </NavLink>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">

              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title}>

                    <div className="w-12 h-12 flex items-center justify-center bg-white text-[#82B438] text-xl shadow-sm mb-5">
                      <Icon />
                    </div>

                    <h3 className="text-lg font-bold text-[#142B43] mb-3">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-600 leading-7">
                      {item.description}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </div>

      {/* ================= FINAL CTA ================= */}
      <div className="relative bg-[#142B43] overflow-hidden">

        <div className="absolute -right-24 -top-32 w-96 h-96 border-[1px] border-white/10 rounded-full" />

        <div className="absolute -right-10 -top-20 w-72 h-72 border-[1px] border-[#91C83E]/20 rounded-full" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-24">

          <div className="max-w-4xl">

            <p className="text-[#91C83E] text-xs font-bold uppercase tracking-[3px] mb-6">
              Let's Work Together
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight">
              Let's Find the Right
              <span className="block text-[#91C83E] mt-2">
                Solutions for Your Business.
              </span>
            </h2>

            <p className="mt-6 text-gray-300 text-base sm:text-lg leading-8 max-w-2xl">
              Connect with Factpro to discuss your accounting,
              consulting, taxation and business advisory
              requirements.
            </p>

            <NavLink
              to="/contact"
              className="inline-flex items-center gap-4 mt-9 bg-[#91C83E] hover:bg-white text-[#142B43] px-8 py-4 font-bold text-sm transition-all duration-300 group"
            >
              Get in Touch

              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
            </NavLink>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Services;
