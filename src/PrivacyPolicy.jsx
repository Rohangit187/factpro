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
  const lastUpdated = "28 December 2026";

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-[#102F59] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <div className="flex justify-center mb-6">
            <div className="bg-[#28B6B4]/15 p-5 rounded-full">
              <FaShieldAlt className="text-[#28B6B4] text-4xl" />
            </div>
          </div>

          <p className="text-[#28B6B4] uppercase tracking-[4px] text-sm font-semibold mb-4">
            CSC & Associates
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Privacy Policy
          </h1>

          <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto leading-8">
            Your privacy and the protection of your personal information
            are important to us. This Privacy Policy explains how CSC &
            Associates collects, uses, stores and protects your information.
          </p>

          <p className="mt-7 text-sm text-gray-400">
            Last Updated: {lastUpdated}
          </p>

        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-6 py-16">

        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <div className="flex items-center gap-3 mb-5">
            <FaFileAlt className="text-[#28B6B4] text-2xl" />
            <h2 className="text-2xl font-bold text-[#102F59]">
              1. Introduction
            </h2>
          </div>

          <p className="text-gray-600 leading-8">
            CSC & Associates ("we", "our", "us" or "the Firm") is a
            professional Chartered Accountancy firm providing Audit &
            Assurance, Tax Advisory, Risk Advisory and Global Business
            Management services.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            This Privacy Policy describes our practices regarding the
            collection, use, processing, disclosure and protection of
            personal information when you visit our website,
            communicate with us, or use our professional services.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            By accessing our website or engaging with our services,
            you acknowledge that you have read this Privacy Policy.
          </p>

        </div>

        {/* Information Collection */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <div className="flex items-center gap-3 mb-5">
            <FaDatabase className="text-[#28B6B4] text-2xl" />
            <h2 className="text-2xl font-bold text-[#102F59]">
              2. Information We Collect
            </h2>
          </div>

          <p className="text-gray-600 leading-8 mb-5">
            We may collect the following categories of information
            depending on your interaction with our firm:
          </p>

          <ul className="space-y-4 text-gray-600 leading-7 list-disc pl-6">

            <li>
              <strong className="text-[#102F59]">
                Personal Information:
              </strong>
              Name, email address, phone number, residential or business
              address and other contact details.
            </li>

            <li>
              <strong className="text-[#102F59]">
                Business Information:
              </strong>
              Company name, business registration details, organisational
              information and other details required to provide professional
              services.
            </li>

            <li>
              <strong className="text-[#102F59]">
                Financial and Tax Information:
              </strong>
              Financial statements, tax records, accounting information,
              invoices, transaction details and supporting documents
              voluntarily provided for professional engagements.
            </li>

            <li>
              <strong className="text-[#102F59]">
                Technical Information:
              </strong>
              IP address, browser type, device information, operating
              system, website usage information and access logs.
            </li>

            <li>
              <strong className="text-[#102F59]">
                Communication Information:
              </strong>
              Information shared through contact forms, emails, telephone
              calls, meetings and other communications.
            </li>

          </ul>

        </div>

        {/* Use of Information */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <div className="flex items-center gap-3 mb-5">
            <FaUserShield className="text-[#28B6B4] text-2xl" />
            <h2 className="text-2xl font-bold text-[#102F59]">
              3. How We Use Your Information
            </h2>
          </div>

          <p className="text-gray-600 leading-8 mb-5">
            The information collected may be used for the following
            legitimate business and professional purposes:
          </p>

          <ul className="space-y-3 text-gray-600 leading-7 list-disc pl-6">
            <li>To provide Audit & Assurance and accounting services.</li>
            <li>To deliver tax advisory and compliance services.</li>
            <li>To provide risk advisory and business management solutions.</li>
            <li>To respond to enquiries, requests and client communications.</li>
            <li>To prepare reports, financial statements and professional documents.</li>
            <li>To comply with applicable laws, regulations and professional obligations.</li>
            <li>To maintain internal records and improve our website and services.</li>
            <li>To protect against fraud, misuse and unauthorised activities.</li>
          </ul>

        </div>

        {/* Data Protection */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <div className="flex items-center gap-3 mb-5">
            <FaLock className="text-[#28B6B4] text-2xl" />
            <h2 className="text-2xl font-bold text-[#102F59]">
              4. Data Security and Confidentiality
            </h2>
          </div>

          <p className="text-gray-600 leading-8">
            We take reasonable technical, organisational and administrative
            measures to protect personal and confidential information
            against unauthorised access, alteration, disclosure, loss
            or destruction.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            Access to client information is restricted to authorised
            personnel and professional representatives who require
            such information for legitimate business purposes.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            However, no electronic transmission or storage system can
            be guaranteed to be completely secure. Accordingly, while
            we take reasonable precautions, we cannot guarantee
            absolute security.
          </p>

        </div>

        {/* Sharing Information */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <h2 className="text-2xl font-bold text-[#102F59] mb-5">
            5. Sharing and Disclosure of Information
          </h2>

          <p className="text-gray-600 leading-8 mb-4">
            We do not sell or rent personal information to third parties.
            We may disclose information in limited circumstances, including:
          </p>

          <ul className="space-y-3 text-gray-600 leading-7 list-disc pl-6">
            <li>To employees and authorised professional representatives.</li>
            <li>To external service providers assisting with our business operations.</li>
            <li>To government authorities, regulators and statutory bodies where legally required.</li>
            <li>To professional advisers, auditors or legal representatives where necessary.</li>
            <li>Where disclosure is authorised by the individual or otherwise permitted by applicable law.</li>
          </ul>

        </div>

        {/* Cookies */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <div className="flex items-center gap-3 mb-5">
            <FaCookieBite className="text-[#28B6B4] text-2xl" />
            <h2 className="text-2xl font-bold text-[#102F59]">
              6. Cookies and Website Technologies
            </h2>
          </div>

          <p className="text-gray-600 leading-8">
            Our website may use cookies and similar technologies to
            improve website functionality, understand visitor behaviour
            and enhance the browsing experience.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            You may manage or disable cookies through your browser
            settings. Please note that disabling certain cookies may
            affect some website functionalities.
          </p>

        </div>

        {/* Third Party Links */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <h2 className="text-2xl font-bold text-[#102F59] mb-5">
            7. Third-Party Websites
          </h2>

          <p className="text-gray-600 leading-8">
            Our website may contain links to external websites or
            third-party platforms. These websites operate independently
            and have their own privacy policies and practices.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            CSC & Associates is not responsible for the privacy practices,
            content or security of third-party websites. We encourage
            visitors to review their respective privacy policies.
          </p>

        </div>

        {/* Retention */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <h2 className="text-2xl font-bold text-[#102F59] mb-5">
            8. Data Retention
          </h2>

          <p className="text-gray-600 leading-8">
            We retain personal and professional information only for
            as long as necessary to fulfil the purposes for which it
            was collected, comply with legal and regulatory obligations,
            meet professional record-keeping requirements and resolve
            disputes.
          </p>

        </div>

        {/* User Rights */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <div className="flex items-center gap-3 mb-5">
            <FaUserShield className="text-[#28B6B4] text-2xl" />
            <h2 className="text-2xl font-bold text-[#102F59]">
              9. Your Privacy Rights
            </h2>
          </div>

          <p className="text-gray-600 leading-8 mb-4">
            Subject to applicable laws, you may have the right to:
          </p>

          <ul className="space-y-3 text-gray-600 leading-7 list-disc pl-6">
            <li>Request access to your personal information.</li>
            <li>Request correction or updating of inaccurate information.</li>
            <li>Request erasure of personal information where legally permissible.</li>
            <li>Withdraw consent where processing is based on consent.</li>
            <li>Raise concerns or grievances regarding the handling of your information.</li>
          </ul>

          <p className="text-gray-600 leading-8 mt-4">
            Certain information may need to be retained to satisfy
            statutory, regulatory or professional obligations.
          </p>

        </div>

        {/* Children's Privacy */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <h2 className="text-2xl font-bold text-[#102F59] mb-5">
            10. Children's Privacy
          </h2>

          <p className="text-gray-600 leading-8">
            Our website and professional services are primarily intended
            for businesses, organisations and individuals seeking
            professional financial and advisory services. We do not
            knowingly collect personal information from children
            in violation of applicable laws.
          </p>

        </div>

        {/* Changes */}
        <div className="bg-white rounded-2xl shadow-sm p-7 md:p-10 mb-8 border border-gray-100">

          <h2 className="text-2xl font-bold text-[#102F59] mb-5">
            11. Changes to This Privacy Policy
          </h2>

          <p className="text-gray-600 leading-8">
            We reserve the right to update or modify this Privacy Policy
            from time to time to reflect changes in our business
            practices, technology, legal requirements or regulatory
            obligations.
          </p>

          <p className="text-gray-600 leading-8 mt-4">
            Any updated version will be published on this page with
            a revised "Last Updated" date. We encourage visitors to
            review this page periodically.
          </p>

        </div>

        {/* Contact Information */}
        <div className="bg-[#102F59] rounded-2xl shadow-lg p-8 md:p-10 text-white">

          <div className="flex items-center gap-3 mb-5">
            <FaEnvelope className="text-[#28B6B4] text-2xl" />
            <h2 className="text-2xl font-bold">
              12. Contact Us
            </h2>
          </div>

          <p className="text-gray-300 leading-8 mb-7">
            If you have any questions, concerns or requests regarding
            this Privacy Policy or the handling of your personal
            information, please contact us using the details below.
          </p>

          <div className="space-y-5 text-sm">

            <div className="flex gap-3 items-start">
              <FaMapMarkerAlt className="text-[#28B6B4] mt-1 shrink-0" />
              <p className="text-gray-300 leading-7">
                P. No. 46, 1-10-68/8, 102, Alamelu Heights,
                Chikoti Gardens, St. No. 3, Begumpet,
                Hyderabad, Telangana, India.
              </p>
            </div>

            <div className="flex gap-3 items-center">
              <FaPhoneAlt className="text-[#28B6B4] shrink-0" />
              <a
                href="tel:+919849641567"
                className="text-gray-300 hover:text-[#28B6B4] transition"
              >
                +91 9849641567
              </a>
            </div>

            <div className="flex gap-3 items-center">
              <FaEnvelope className="text-[#28B6B4] shrink-0" />
              <a
                href="mailto:kishore.c@cscassociates.in"
                className="text-gray-300 hover:text-[#28B6B4] transition break-all"
              >
                kishore.c@cscassociates.in
              </a>
            </div>

            <div className="flex gap-3 items-center">
              <FaGlobe className="text-[#28B6B4] shrink-0" />
              <a
                href="https://www.cscassociates.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#28B6B4] transition"
              >
                www.cscassociates.in
              </a>
            </div>

          </div>

          <div className="border-t border-white/20 mt-8 pt-6">
            <p className="text-sm text-gray-400">
              CSC & Associates
            </p>

            <p className="text-sm text-[#28B6B4] mt-2 font-semibold">
              Success Through Efficiency – Efficiency Through Expertise.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
};

export default PrivacyPolicy;
