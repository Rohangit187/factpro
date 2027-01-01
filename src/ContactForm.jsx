
import React, { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaCommentAlt,
  FaPaperPlane,
  FaMapMarkerAlt,
  FaBuilding,
  FaGlobe,
  FaArrowRight,
} from "react-icons/fa";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "mobile"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      setStatus("Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsSending(true);
    setStatus("");

    try {
      await emailjs.send(
        "service_hslzqr8",
        "template_265e5rw",
        {
          name: formData.name,
          mobile: formData.mobile,
          email: formData.email,
          message: formData.message,
        },
        "yzK-daaglfFUzMHFj"
      );

      setStatus("success");
      setFormData({
        name: "",
        mobile: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Unable to submit your enquiry. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const inputClass =
    "w-full bg-white border border-gray-200 rounded-md px-4 py-3.5 text-gray-800 placeholder-gray-400 outline-none transition focus:border-[#8CC63E] focus:ring-2 focus:ring-[#8CC63E]/10";

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Heading */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-end mb-14">
          <div>
            <p className="text-[#75AC30] font-bold uppercase tracking-[3px] text-sm mb-4">
              Contact Our Team
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#102F59] leading-tight">
              Let's Talk About
              <span className="block text-[#75AC30]">
                Your Business.
              </span>
            </h1>
          </div>

          <p className="text-gray-500 text-base md:text-lg leading-8 max-w-xl">
            Every business has unique requirements. Connect with FACTPRO
            India Private Limited for professional guidance, reliable
            business solutions and expert assistance.
          </p>
        </div>

        {/* Main Contact Area */}
        <div className="grid lg:grid-cols-12 border border-gray-200 rounded-xl overflow-hidden shadow-sm">

          {/* Left Information */}
          <div className="lg:col-span-4 bg-[#102F59] text-white p-7 sm:p-10 lg:p-11 relative overflow-hidden">

            <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full border-[35px] border-white/5" />

            <div className="relative z-10">
              <span className="text-[#8CC63E] text-xs font-bold uppercase tracking-[3px]">
                Contact Details
              </span>

              <h2 className="text-2xl md:text-3xl font-bold mt-5 leading-snug">
                We Would Love To Hear From You.
              </h2>

              <p className="text-gray-300 text-sm leading-7 mt-5">
                Have a business enquiry? Reach out to our team using
                the details below.
              </p>

              {/* Address */}
              <div className="mt-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#8CC63E] text-[#102F59] rounded-md flex items-center justify-center">
                    <FaBuilding />
                  </div>

                  <h3 className="font-bold text-lg">
                    Head Office
                  </h3>
                </div>

                <div className="flex gap-3">
                  <FaMapMarkerAlt className="text-[#8CC63E] mt-1 shrink-0" />

                  <p className="text-gray-300 text-sm leading-7">
                    P. No. 46, 1-10-68/8, F. No. 102,
                    Alamelu Heights, St. No. 3,
                    Chikoti Gardens, Begumpet,
                    Hyderabad – 500016.
                  </p>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mt-9 space-y-6 border-t border-white/15 pt-8">

                <a
                  href="tel:04040064798"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-md flex items-center justify-center text-[#8CC63E] group-hover:bg-[#8CC63E] group-hover:text-[#102F59] transition">
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Call Us
                    </p>
                    <p className="text-sm font-semibold mt-1">
                      040-4006 4798
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@factpro.in"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-md flex items-center justify-center text-[#8CC63E] group-hover:bg-[#8CC63E] group-hover:text-[#102F59] transition">
                    <FaEnvelope />
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Email Us
                    </p>
                    <p className="text-sm font-semibold mt-1">
                      info@factpro.in
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.factpro.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-md flex items-center justify-center text-[#8CC63E] group-hover:bg-[#8CC63E] group-hover:text-[#102F59] transition">
                    <FaGlobe />
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Website
                    </p>
                    <p className="text-sm font-semibold mt-1">
                      www.factpro.in
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-10 pt-7 border-t border-white/15">
                <p className="text-xs text-[#8CC63E] font-bold uppercase tracking-widest">
                  Our Philosophy
                </p>
                <p className="mt-3 text-lg font-semibold">
                  Integrity | Commitment | Intelligence
                </p>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-8 p-7 sm:p-10 lg:p-14 bg-[#F8FAFC]">

            <div className="mb-9">
              <p className="text-[#75AC30] text-xs font-bold uppercase tracking-[3px]">
                Enquiry Form
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#102F59] mt-3">
                Send Us Your Enquiry
              </h2>

              <p className="text-gray-500 text-sm mt-3 leading-7">
                Please complete the form and provide a brief description
                of the assistance you require.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-[#102F59] mb-2"
                >
                  Your Full Name *
                </label>

                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#75AC30]" />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              {/* Phone and Email */}
              <div className="grid sm:grid-cols-2 gap-6">

                <div>
                  <label
                    htmlFor="mobile"
                    className="block text-sm font-semibold text-[#102F59] mb-2"
                  >
                    Mobile Number *
                  </label>

                  <div className="relative">
                    <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-[#75AC30]" />

                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#102F59] mb-2"
                  >
                    Email Address *
                  </label>

                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#75AC30]" />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      autoComplete="email"
                      required
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-[#102F59] mb-2"
                >
                  How Can We Assist You? *
                </label>

                <div className="relative">
                  <FaCommentAlt className="absolute left-4 top-4 text-[#75AC30]" />

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your business requirements..."
                    rows={6}
                    required
                    className={`${inputClass} pl-11 resize-none`}
                  />
                </div>
              </div>

              {/* Status */}
              {status && (
                <div
                  className={`rounded-md p-3 text-sm ${
                    status === "success"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {status === "success"
                    ? "Thank you! Your enquiry has been submitted successfully."
                    : status}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isSending}
                className="w-full sm:w-auto min-w-56 flex items-center justify-center gap-4 bg-[#102F59] hover:bg-[#75AC30] hover:text-[#102F59] text-white px-8 py-4 rounded-md font-bold transition duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSending ? "Sending..." : "Send Enquiry"}

                {!isSending && <FaPaperPlane />}
              </button>

              <p className="text-xs text-gray-400 leading-6">
                By submitting this form, you agree to share your
                information with FACTPRO India Private Limited for
                responding to your enquiry.
              </p>

            </form>
          </div>
        </div>

        {/* Bottom Footer Line */}
        <div className="mt-10 flex flex-col sm:flex-row justify-between gap-3 border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} FACTPRO India Private Limited.
          </p>

          <p className="text-sm text-[#102F59] font-semibold">
            Professional Business Solutions
            <FaArrowRight className="inline ml-2 text-[#75AC30]" />
          </p>
        </div>

      </div>
    </section>
  );
};

export default ContactForm;
