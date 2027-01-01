
import React from "react";
import {
  FaArrowRight,
  FaBookOpen,
  FaBuilding,
  FaCalculator,
  FaChartLine,
  FaCheckCircle,
  FaClipboardCheck,
  FaGlobe,
  FaHandshake,
  FaLandmark,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const services = [
  {
    number: "01",
    title: "Corporate Consulting",
    subtitle: "Strategic Financial & Corporate Solutions",
    description:
      "Professional consulting solutions to improve financial performance, business efficiency and strategic decision-making.",
    icon: FaBuilding,
    items: [
      "Business Valuation",
      "Financial Modelling and Forecasting",
      "Virtual CFO Services",
      "Pre-Payment Audit",
      "Inventory Management",
      "Fixed Assets Management",
      "Financial Bidding and Costing",
      "Financial Planning and MIS",
    ],
  },
  {
    number: "02",
    title: "Bookkeeping & Outsourcing",
    subtitle: "Reliable Accounting. Better Business Control.",
    description:
      "Comprehensive accounting and bookkeeping solutions that help businesses maintain accurate financial records and streamline operations.",
    icon: FaBookOpen,
    items: [
      "Accounts Receivable and Payable",
      "Bank Reconciliation",
      "Invoice Processing",
      "Journal Entry Management",
      "General Ledger Maintenance",
      "Expense Ledger Maintenance",
      "Ageing Reports and Summaries",
      "Financial Statement Preparation",
      "Trial Balance and Profit & Loss",
    ],
  },
  {
    number: "03",
    title: "Business Advisory",
    subtitle: "Building Efficient & Sustainable Businesses",
    description:
      "We help organizations strengthen internal controls, identify business risks and improve operational performance.",
    icon: FaChartLine,
    items: [
      "Internal Audit",
      "Risk Assessment",
      "SOP Development",
      "Operational Audit",
      "SOX Compliance",
      "Internal Control Evaluation",
      "Business Process Improvement",
      "Risk Monitoring",
    ],
  },
  {
    number: "04",
    title: "Taxation Advisory",
    subtitle: "Professional Tax Planning & Compliance",
    description:
      "Professional taxation assistance for businesses and individuals covering direct taxation, GST and regulatory requirements.",
    icon: FaCalculator,
    groups: [
      {
        heading: "Corporate Taxation",
        items: [
          "Corporate Tax Return and Audit",
          "Withholding Tax Advisory",
          "Tax Consultancy",
          "Tax Planning",
          "Form 15CB Certification",
          "Tax Due Diligence",
        ],
      },
      {
        heading: "Goods & Services Tax",
        items: [
          "GST Registration",
          "GST Return Filing",
          "GST Consultancy",
          "GST Due Diligence",
          "GST Health Check",
          "GST Assessment Support",
        ],
      },
      {
        heading: "Individual Taxation & ICDS",
        items: [
          "Books of Accounts Review",
          "Tax Audit",
          "Income Tax Computation",
          "Income Tax Return Filing",
          "ICDS Advisory",
        ],
      },
    ],
  },
  {
    number: "05",
    title: "Secretarial Services",
    subtitle: "Corporate Governance & Regulatory Support",
    description:
      "Corporate secretarial and compliance support to assist organizations with statutory documentation and regulatory obligations.",
    icon: FaClipboardCheck,
    items: [
      "Company, LLP and OPC Formation",
      "Company Name Changes",
      "Company Dissolution and Strike Off",
      "Annual General Meetings",
      "Board Meeting Documentation",
      "Statutory Register Maintenance",
      "Annual Returns and Accounts Filing",
      "XBRL Financial Statement Filing",
      "Secretarial Due Diligence",
      "Secretarial Compliance Audit",
      "Share Capital Management",
    ],
  },
  {
    number: "06",
    title: "HR Advisory & Payroll",
    subtitle: "People Management. Operational Excellence.",
    description:
      "Structured HR advisory, recruitment and payroll management solutions to support workforce administration and organizational development.",
    icon: FaUsers,
    groups: [
      {
        heading: "HR Strategy",
        items: [
          "HR Policies and Procedures",
          "Manpower Planning",
          "Organization Structure",
          "Job Description Development",
          "Employee Scorecards",
        ],
      },
      {
        heading: "Recruitment",
        items: [
          "Talent Acquisition",
          "Interview Assistance",
          "Background Verification",
          "Appointment Letters",
          "Employee File Management",
        ],
      },
      {
        heading: "Payroll Management",
        items: [
          "Monthly Payroll Preparation",
          "Attendance Management",
          "Salary Slip Distribution",
          "Employee Tax Computation",
          "Full and Final Settlement",
          "PF, ESIC and LWF Compliance",
          "HR Audit and Training",
        ],
      },
    ],
  },
];

const expertise = [
  {
    icon: FaLandmark,
    title: "Financial Management",
    description:
      "Structured financial planning, reporting and management support.",
  },
  {
    icon: FaShieldAlt,
    title: "Compliance Support",
    description:
      "Professional assistance with statutory and corporate compliance.",
  },
  {
    icon: FaGlobe,
    title: "Professional Advisory",
    description:
      "Business-focused guidance across multiple management functions.",
  },
  {
    icon: FaHandshake,
    title: "Client Partnership",
    description:
      "Building professional relationships through integrity and commitment.",
  },
];

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#8CC63E] hover:shadow-xl">

      <div className="relative overflow-hidden bg-[#102F59] p-7 md:p-9">
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[25px] border-white/5 transition-transform duration-500 group-hover:scale-110" />

        <div className="relative flex items-center justify-between">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#8CC63E] text-2xl text-[#102F59]">
            <Icon />
          </div>

          <span className="text-5xl font-bold text-white/20">
            {service.number}
          </span>
        </div>

        <div className="relative mt-8">
          <h3 className="text-2xl font-bold text-white md:text-3xl">
            {service.title}
          </h3>

          <p className="mt-3 text-sm font-semibold text-[#A9D66C]">
            {service.subtitle}
          </p>

          <p className="mt-5 leading-7 text-gray-300">
            {service.description}
          </p>
        </div>
      </div>

      <div className="flex-1 p-7 md:p-9">
        {service.groups ? (
          <div className="space-y-7">
            {service.groups.map((group) => (
              <div key={group.heading}>
                <h4 className="mb-4 flex items-center gap-3 font-bold text-[#102F59]">
                  <span className="h-6 w-1 rounded-full bg-[#8CC63E]" />
                  {group.heading}
                </h4>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-6 text-gray-600"
                    >
                      <FaCheckCircle className="mt-1 shrink-0 text-[#8CC63E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {service.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-6 text-gray-600"
              >
                <FaCheckCircle className="mt-1 shrink-0 text-[#8CC63E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 px-7 py-5 md:px-9">
        <span className="text-xs font-bold tracking-wide text-[#102F59]">
          FACTPRO
        </span>

        <Link
          to="/contact"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#75AC30] transition hover:text-[#102F59]"
        >
          Enquire Now
          <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <main className="overflow-hidden bg-white pt-20">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#102F59]">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute right-10 top-20 h-64 w-64 rounded-full bg-[#8CC63E]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <div className="max-w-4xl">

            <span className="inline-flex items-center gap-3 rounded-full border border-[#8CC63E]/40 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#A9D66C]">
              <span className="h-2 w-2 rounded-full bg-[#8CC63E]" />
              Our Professional Services
            </span>

            <h1 className="mt-8 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
              Expertise That
              <span className="block text-[#8CC63E]">
                Moves Business Forward.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
              Integrated corporate consulting, accounting, taxation,
              business advisory and HR solutions designed to support
              your organization's financial and operational needs.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-lg bg-[#8CC63E] px-7 py-4 font-bold text-[#102F59] transition hover:bg-white"
              >
                Discuss Your Requirements
                <FaArrowRight />
              </Link>

              <a
                href="#our-services"
                className="inline-flex items-center gap-3 rounded-lg border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Services
                <FaArrowRight />
              </a>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-7 border-t border-white/20 pt-9 md:grid-cols-4">
            {[
              ["06", "Core Service Areas"],
              ["360°", "Business Perspective"],
              ["01", "Integrated Approach"],
              ["100%", "Service Commitment"],
            ].map(([value, label]) => (
              <div key={label}>
                <h3 className="text-3xl font-bold text-[#8CC63E] md:text-4xl">
                  {value}
                </h3>
                <p className="mt-2 text-sm text-gray-300">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#75AC30]">
            What We Do
          </span>

          <h2 className="mt-5 text-3xl font-bold text-[#102F59] md:text-5xl">
            Comprehensive Solutions.
            <span className="block text-[#75AC30]">
              Professional Excellence.
            </span>
          </h2>

          <p className="mt-7 text-base leading-8 text-gray-600 md:text-lg">
            Factpro India Private Limited provides professional
            business services in accounting, management reporting,
            corporate consulting, taxation and business advisory.
            Our approach combines professional knowledge and
            practical solutions to address business requirements.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            {["Integrity", "Commitment", "Intelligence"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#8CC63E]/40 bg-[#F5F9EF] px-6 py-3 text-sm font-bold text-[#547F20]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN SERVICES */}
      <section
        id="our-services"
        className="bg-[#F6F8FA] px-5 py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#75AC30]">
                Our Expertise
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#102F59] md:text-5xl">
                Services Designed Around Your Business
              </h2>
            </div>

            <p className="max-w-md leading-7 text-gray-600">
              Discover our range of professional services
              developed to support your financial and
              operational requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.number} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* PROFESSIONAL EXPERTISE */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#75AC30]">
              Our Professional Approach
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#102F59] md:text-5xl">
              More Than Professional Services
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              We believe in building long-term relationships through
              transparency, professional guidance and commitment.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#8CC63E] hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EFF6E5] text-2xl text-[#75AC30] transition group-hover:bg-[#8CC63E] group-hover:text-white">
                    <Icon />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#102F59]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <div className="mt-6 h-1 w-12 rounded-full bg-[#8CC63E] transition-all group-hover:w-20" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY FACTPRO */}
      <section className="bg-[#F5F8FA] px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#75AC30]">
              Why Factpro
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#102F59] md:text-5xl">
              Professional Expertise.
              <span className="block text-[#75AC30]">
                Meaningful Business Value.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Our professional approach focuses on understanding
              client requirements and delivering practical,
              structured business solutions.
            </p>

            <div className="mt-9 space-y-5">
              {[
                "Client-focused business solutions",
                "Integrity and transparency",
                "Professional and practical guidance",
                "Technology-driven working practices",
                "Commitment to quality and timely delivery",
              ].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <FaCheckCircle className="mt-1 shrink-0 text-xl text-[#8CC63E]" />
                  <p className="font-medium leading-7 text-gray-700">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-[#102F59] p-8 md:p-12">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[30px] border-white/5" />

            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#8CC63E] text-3xl text-[#102F59]">
                <FaHandshake />
              </div>

              <h3 className="mt-9 text-3xl font-bold leading-tight text-white md:text-4xl">
                Driven by
                <span className="block text-[#8CC63E]">Integrity.</span>
                <span className="block text-[#8CC63E]">Commitment.</span>
                <span className="block text-[#8CC63E]">Intelligence.</span>
              </h3>

              <p className="mt-7 leading-8 text-gray-300">
                We bring together professional knowledge,
                practical experience and a collaborative
                approach to support business requirements.
              </p>

              <div className="mt-10 border-t border-white/15 pt-7">
                <p className="text-sm font-bold uppercase tracking-widest text-[#A9D66C]">
                  Factpro India Private Limited
                </p>
                <p className="mt-2 text-sm text-gray-400">
                  Your Professional Business Services Partner
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-5xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EFF6E5] text-2xl text-[#75AC30]">
            <FaHandshake />
          </div>

          <span className="mt-7 block text-sm font-bold uppercase tracking-[0.2em] text-[#75AC30]">
            Let's Work Together
          </span>

          <h2 className="mt-5 text-3xl font-bold text-[#102F59] md:text-5xl">
            Let's Build a Stronger
            <span className="block text-[#75AC30]">
              Business Together.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-600">
            Connect with Factpro to discuss your accounting,
            taxation, corporate consulting and business
            advisory requirements.
          </p>

          <Link
            to="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#102F59] px-8 py-4 font-bold text-white transition hover:bg-[#75AC30]"
          >
            Contact Our Team
            <FaArrowRight />
          </Link>

        </div>
      </section>

      {/* BRAND FOOTER STRIP */}
      <section className="border-t border-gray-100 bg-[#F8FAFB] px-5 py-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm font-bold tracking-wide text-[#102F59]">
            FACTPRO INDIA PRIVATE LIMITED
          </p>

          <p className="mt-2 text-xs tracking-widest text-gray-500">
            INTEGRITY | COMMITMENT | INTELLIGENCE
          </p>
        </div>
      </section>

    </main>
  );
}
