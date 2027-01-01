
import React from "react";
import {
  FaBuilding,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
} from "react-icons/fa";

const CompanyContactInfo = () => {
  const contactCards = [
    {
      icon: FaBuilding,
      title: "Company Name",
      content: (
        <>
          <p className="font-bold text-[#102F59]">
            FACTPRO INDIA PRIVATE LIMITED
          </p>
          <p className="mt-2 text-sm">
            Corporate Consulting & Business Advisory
          </p>
          <p className="mt-3 text-sm font-semibold text-[#91C83E]">
            Integrity | Commitment | Intelligence
          </p>
        </>
      ),
    },
    {
      icon: FaMapMarkerAlt,
      title: "Corporate Office",
      content: (
        <p>
          P. No. 46, 1-10-68/8,
          <br />
          F. No. 102, Alamelu Heights,
          <br />
          St. No. 3, Chikoti Gardens,
          <br />
          Begumpet,
          <br />
          Hyderabad – 500016,
          <br />
          Telangana, India.
        </p>
      ),
    },
    {
      icon: FaPhone,
      title: "Contact Number",
      content: (
        <>
          <a
            href="tel:+914040064798"
            className="font-semibold hover:text-[#91C83E] transition"
          >
            040-4006 4798
          </a>
          <p className="mt-3 text-xs text-gray-500">
            Contact our team for business enquiries
            and professional assistance.
          </p>
        </>
      ),
    },
    {
      icon: FaEnvelope,
      title: "Email Address",
      content: (
        <>
          <a
            href="mailto:info@factpro.in"
            className="font-medium break-all hover:text-[#91C83E] transition"
          >
            info@factpro.in
          </a>
          <p className="mt-3 text-xs text-gray-500">
            Reach out to us for enquiries,
            consultations and business support.
          </p>
        </>
      ),
    },
  ];

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">

          <p className="text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#91C83E] mb-3">
            Contact Information
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F59]">
            Connect With Factpro
          </h2>

          <p className="mt-5 text-gray-600 text-base sm:text-lg leading-8">
            Whether you need assistance with Corporate Consulting,
            Accounting, Taxation, Business Advisory or HR Management,
            our team is here to support your business with professional
            expertise and commitment.
          </p>

        </div>

        {/* Contact Information Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {contactCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="group bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#91C83E]/50 transition-all duration-300"
              >

                {/* Icon */}
                <div
                  className={`w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center text-xl transition-all duration-300 ${
                    index % 2 === 0
                      ? "bg-[#102F59]/10 text-[#102F59] group-hover:bg-[#102F59] group-hover:text-white"
                      : "bg-[#91C83E]/10 text-[#80B52E] group-hover:bg-[#91C83E] group-hover:text-white"
                  }`}
                >
                  <Icon />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-[#102F59] mb-4">
                  {card.title}
                </h3>

                {/* Content */}
                <div className="text-gray-600 text-sm leading-7">
                  {card.content}
                </div>

              </div>
            );
          })}

        </div>

        {/* Additional Information */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Email Information */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 bg-[#F5F8F2] rounded-2xl p-7 border border-gray-100">

            <div className="w-12 h-12 shrink-0 rounded-xl bg-[#91C83E]/15 flex items-center justify-center text-[#80B52E] text-xl">
              <FaEnvelope />
            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-lg font-bold text-[#102F59]">
                Professional Enquiries
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Connect with Factpro for accounting,
                taxation, consulting and advisory services.
              </p>

              <a
                href="mailto:info@factpro.in"
                className="mt-3 inline-block text-[#80B52E] font-semibold hover:text-[#102F59] transition break-all"
              >
                info@factpro.in
              </a>
            </div>

          </div>

          {/* Website Information */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 bg-[#F4F7FA] rounded-2xl p-7 border border-gray-100">

            <div className="w-12 h-12 shrink-0 rounded-xl bg-[#102F59]/10 flex items-center justify-center text-[#102F59] text-xl">
              <FaGlobe />
            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-lg font-bold text-[#102F59]">
                Official Website
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Explore our professional services and
                discover how Factpro can support your business.
              </p>

              <a
                href="https://www.factpro.in"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-[#80B52E] font-semibold hover:text-[#102F59] transition"
              >
                www.factpro.in
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Tagline */}
        <div className="mt-14 text-center border-t border-gray-100 pt-9">

          <p className="text-[#102F59] text-base sm:text-lg font-semibold">
            Driven by Integrity, Commitment & Intelligence.
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Delivering Professional Expertise and Value-Driven Business Solutions.
          </p>

        </div>

      </div>
    </section>
  );
};

export default CompanyContactInfo;
