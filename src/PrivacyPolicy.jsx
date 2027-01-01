
import React from "react";
import {
  FaShieldAlt,
  FaUserShield,
  FaLock,
  FaDatabase,
  FaCookieBite,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGlobe,
  FaFileAlt,
} from "react-icons/fa";

const PrivacyPolicy = () => {
  const lastUpdated = "30 December 2026";

  const sections = [
    {
      title: "1. Introduction",
      icon: <FaFileAlt />,
      content: (
        <>
          <p>
            Factpro India Private Limited ("Factpro", "we", "our" or "us")
            is a professional business services organisation providing
            accounting, management reporting, management consulting and
            Virtual CFO services.
          </p>
          <p>
            This Privacy Policy explains how we collect, use, process,
            store and protect personal and business information when
            you visit our website, contact us or engage with our
            professional services.
          </p>
          <p>
            By accessing our website or sharing information with us,
            you acknowledge that you have read this Privacy Policy.
            Information will be processed in accordance with applicable
            laws and the purposes described in this policy.
          </p>
        </>
      ),
    },
    {
      title: "2. Information We Collect",
      icon: <FaDatabase />,
      content: (
        <>
          <p>
            Depending on your interaction with Factpro, we may collect
            the following categories of information:
          </p>
          <ul>
            <li>
              <strong>Personal Information:</strong> Name, email address,
              phone number, business or residential address and other
              contact details.
            </li>
            <li>
              <strong>Business Information:</strong> Company name,
              business registration details, organisational information
              and details relevant to professional engagements.
            </li>
            <li>
              <strong>Financial and Accounting Information:</strong>
              Financial statements, accounting records, invoices,
              transaction details, tax-related records and supporting
              documents provided for professional services.
            </li>
            <li>
              <strong>Technical Information:</strong> IP address,
              browser type, device information, operating system,
              website usage data and access logs, where collected.
            </li>
            <li>
              <strong>Communication Information:</strong> Information
              shared through contact forms, emails, telephone calls,
              meetings and other communications.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "3. How We Use Your Information",
      icon: <FaUserShield />,
      content: (
        <>
          <p>
            Information collected by Factpro may be used for legitimate
            business and professional purposes, including:
          </p>
          <ul>
            <li>Providing accounting and bookkeeping services.</li>
            <li>Delivering management reporting and Virtual CFO services.</li>
            <li>Providing business consulting and advisory services.</li>
            <li>Supporting taxation, secretarial and compliance-related engagements.</li>
            <li>Providing HR advisory and payroll management services.</li>
            <li>Responding to enquiries and client communications.</li>
            <li>Preparing reports, financial statements and professional documents.</li>
            <li>Maintaining business records and improving our services.</li>
            <li>Meeting applicable legal, regulatory and professional obligations.</li>
            <li>Protecting our business, website and users against fraud or misuse.</li>
          </ul>
        </>
      ),
    },
    {
      title: "4. Data Security and Confidentiality",
      icon: <FaLock />,
      content: (
        <>
          <p>
            Factpro takes reasonable technical, organisational and
            administrative measures to protect personal, financial
            and business information against unauthorised access,
            alteration, disclosure, loss or destruction.
          </p>
          <p>
            Access to confidential client information is intended to
            be limited to authorised personnel and professional
            representatives who require the information for legitimate
            business purposes.
          </p>
          <p>
            However, no electronic transmission or storage system can
            be guaranteed to be completely secure. We therefore cannot
            guarantee absolute security of information transmitted
            through the internet.
          </p>
        </>
      ),
    },
    {
      title: "5. Sharing and Disclosure of Information",
      icon: <FaUserShield />,
      content: (
        <>
          <p>
            Factpro does not sell or rent personal information to
            third parties. Information may be disclosed in limited
            circumstances, such as:
          </p>
          <ul>
            <li>To authorised employees and professional representatives.</li>
            <li>To service providers supporting our business operations.</li>
            <li>To government authorities or regulators where legally required.</li>
            <li>To legal, professional or other advisers where necessary.</li>
            <li>Where disclosure is authorised by the individual or permitted by law.</li>
          </ul>
        </>
      ),
    },
    {
      title: "6. Cookies and Website Technologies",
      icon: <FaCookieBite />,
      content: (
        <>
          <p>
            Our website may use cookies and similar technologies to
            support website functionality, understand visitor activity
            and improve the browsing experience.
          </p>
          <p>
            You can manage or disable cookies through your browser
            settings. Disabling certain cookies may affect some
            website functionalities.
          </p>
        </>
      ),
    },
    {
      title: "7. Third-Party Websites",
      icon: <FaGlobe />,
      content: (
        <>
          <p>
            Our website may contain links to third-party websites
            or platforms for additional information or convenience.
            These websites operate independently and maintain their
            own privacy policies.
          </p>
          <p>
            Factpro does not control the privacy practices or content
            of third-party websites. Visitors are encouraged to review
            the privacy policies of those websites before sharing
            personal information.
          </p>
        </>
      ),
    },
    {
      title: "8. Data Retention",
      icon: <FaDatabase />,
      content: (
        <>
          <p>
            We retain personal and business information for as long
            as reasonably necessary to fulfil the purposes for which
            it was collected, provide professional services, meet
            applicable legal and regulatory obligations, maintain
            required business records and resolve disputes.
          </p>
          <p>
            The retention period may vary depending on the nature
            of the information and the applicable requirements.
          </p>
        </>
      ),
    },
    {
      title: "9. Your Privacy Rights",
      icon: <FaUserShield />,
      content: (
        <>
          <p>
            Subject to applicable laws, you may have the right to:
          </p>
          <ul>
            <li>Request access to your personal information.</li>
            <li>Request correction of inaccurate or incomplete information.</li>
            <li>Request deletion of information where legally permissible.</li>
            <li>Withdraw consent where processing is based on consent.</li>
            <li>Raise questions or concerns about the handling of your information.</li>
          </ul>
          <p>
            Certain information may need to be retained to comply
            with statutory, regulatory or professional obligations.
          </p>
        </>
      ),
    },
    {
      title: "10. Children's Privacy",
      icon: <FaShieldAlt />,
      content: (
        <p>
          Our website and professional services are primarily intended
          for businesses, organisations and individuals seeking
          professional business and financial services. We do not
          knowingly collect personal information from children in
          violation of applicable laws.
        </p>
      ),
    },
    {
      title: "11. Changes to This Privacy Policy",
      icon: <FaFileAlt />,
      content: (
        <>
          <p>
            Factpro may update or modify this Privacy Policy from
            time to time to reflect changes in our business practices,
            website functionality, technology or applicable legal
            and regulatory requirements.
          </p>
          <p>
            Any updated version will be published on this page
            together with a revised "Last Updated" date. We encourage
            visitors to review this page periodically.
          </p>
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9F5]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#EAF2E2] px-6 py-20 md:py-24">

        <div className="absolute -top-24 -right-20 w-80 h-80 bg-[#91C83E]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-[#172D45]/5 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto text-center">

          <div className="flex justify-center mb-7">
            <div className="w-20 h-20 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-[#DDE9D2]">
              <FaShieldAlt className="text-[#719B36] text-4xl" />
            </div>
          </div>

          <p className="text-[#719B36] uppercase tracking-[4px] text-xs md:text-sm font-bold mb-4">
            FACTPRO INDIA PRIVATE LIMITED
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-[#172D45] mb-6">
            Privacy Policy
          </h1>

          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-8">
            Your privacy matters to us. Learn how Factpro collects,
            uses and safeguards your personal and business information
            when you interact with our website and services.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 bg-white border border-[#DDE9D2] rounded-full px-5 py-2.5 text-sm text-gray-600 shadow-sm">
            <FaLock className="text-[#719B36]" />
            Last Updated: {lastUpdated}
          </div>

        </div>
      </section>

      {/* Introduction Note */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 pt-12">

        <div className="bg-white rounded-2xl border border-[#E7EDE2] p-6 md:p-8 shadow-sm">

          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-[#EAF2E2] flex items-center justify-center">
              <FaShieldAlt className="text-[#719B36] text-xl" />
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-[#172D45]">
              Your Information. Our Responsibility.
            </h2>
          </div>

          <p className="text-gray-600 leading-8 text-sm md:text-base">
            We value the trust placed in us by our clients, business
            associates and website visitors. This policy outlines
            our approach to handling information responsibly and
            maintaining confidentiality in our professional
            engagements.
          </p>

        </div>

      </section>

      {/* Policy Sections */}
      <section className="max-w-5xl mx-auto px-5 sm:px-6 py-10">

        <div className="space-y-6">

          {sections.map((section, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl border border-[#E7EDE2] p-6 md:p-9 shadow-sm hover:shadow-md transition-shadow duration-300"
            >

              <div className="flex items-start gap-4 mb-5">

                <div className="w-11 h-11 rounded-xl bg-[#EAF2E2] flex items-center justify-center shrink-0">
                  <span className="text-[#719B36] text-lg">
                    {section.icon}
                  </span>
                </div>

                <h2 className="text-xl md:text-2xl font-bold text-[#172D45] pt-1.5">
                  {section.title}
                </h2>

              </div>

              <div className="policy-content text-sm md:text-base text-gray-600 leading-8 space-y-4">
                {section.content}
              </div>

            </article>
          ))}

        </div>

        {/* Contact Section */}
        <div className="mt-10 bg-[#172D45] rounded-2xl p-7 md:p-10 text-white shadow-lg overflow-hidden relative">

          <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#91C83E]/10 rounded-full" />

          <div className="relative">

            <div className="flex items-center gap-4 mb-5">

              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                <FaEnvelope className="text-[#91C83E] text-xl" />
              </div>

              <h2 className="text-2xl md:text-3xl font-bold">
                12. Contact Us
              </h2>

            </div>

            <p className="text-gray-300 leading-8 mb-8 max-w-3xl text-sm md:text-base">
              If you have any questions, concerns or requests regarding
              this Privacy Policy or the handling of your personal
              information, you can contact Factpro using the details below.
            </p>

            <div className="grid md:grid-cols-2 gap-7">

              {/* Address */}
              <div className="flex gap-4 items-start">

                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt className="text-[#91C83E]" />
                </div>

                <div>
                  <h3 className="font-semibold mb-2 text-white">
                    Registered / Office Address
                  </h3>

                  <p className="text-sm text-gray-300 leading-7">
                    P. No: 46, 1-10-68/8,
                    F. No: 102, Alamelu Heights,
                    St. No: 3, Chikoti Gardens,
                    Begumpet, Hyderabad – 500016.
                  </p>
                </div>

              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start">

                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <FaPhoneAlt className="text-[#91C83E]" />
                </div>

                <div>
                  <h3 className="font-semibold mb-2 text-white">
                    Phone
                  </h3>

                  <a
                    href="tel:04040064798"
                    className="text-sm text-gray-300 hover:text-[#91C83E] transition"
                  >
                    040-4006 4798
                  </a>
                </div>

              </div>

              {/* Email */}
              <div className="flex gap-4 items-start">

                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <FaEnvelope className="text-[#91C83E]" />
                </div>

                <div>
                  <h3 className="font-semibold mb-2 text-white">
                    Email Address
                  </h3>

                  <a
                    href="mailto:info@factpro.in"
                    className="text-sm text-gray-300 hover:text-[#91C83E] transition break-all"
                  >
                    info@factpro.in
                  </a>
                </div>

              </div>

              {/* Website */}
              <div className="flex gap-4 items-start">

                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <FaGlobe className="text-[#91C83E]" />
                </div>

                <div>
                  <h3 className="font-semibold mb-2 text-white">
                    Website
                  </h3>

                  <a
                    href="https://www.factpro.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-300 hover:text-[#91C83E] transition"
                  >
                    www.factpro.in
                  </a>
                </div>

              </div>

            </div>

            <div className="border-t border-white/15 mt-9 pt-6">

              <p className="text-sm font-bold text-[#91C83E]">
                FACTPRO INDIA PRIVATE LIMITED
              </p>

              <p className="text-sm text-gray-400 mt-2">
                Driven by Integrity | Commitment | Intelligence
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Bottom Note */}
      <section className="border-t border-[#E3EADF] bg-white">

        <div className="max-w-5xl mx-auto px-6 py-7 text-center">

          <p className="text-sm text-gray-500 leading-7">
            © {new Date().getFullYear()} Factpro India Private Limited.
            All Rights Reserved.
          </p>

          <p className="text-xs text-gray-400 mt-2">
            Your trust and confidentiality remain important to us.
          </p>

        </div>

      </section>

      {/* Content Styling */}
      <style>{`
        .policy-content ul {
          list-style: none;
          padding-left: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .policy-content ul li {
          position: relative;
          padding-left: 24px;
        }

        .policy-content ul li::before {
          content: "";
          position: absolute;
          left: 2px;
          top: 12px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #91C83E;
        }

        .policy-content strong {
          color: #172D45;
          font-weight: 600;
        }
      `}</style>

    </div>
  );
};

export default PrivacyPolicy;
