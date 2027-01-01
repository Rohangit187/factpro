
import { FaWhatsapp } from "react-icons/fa";

const FloatingWhatsApp = () => {
  const phoneNumber = "040-4006 4798";

  const message =
    "Hello Factpro India Private Limited, I would like to know more about your professional services, including Corporate Consulting, Accounting, Taxation and Business Advisory. Please share the details.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Factpro India Private Limited on WhatsApp"
      className="
        fixed bottom-6 right-6 z-50
        flex items-center justify-center
        w-12 h-12
        sm:w-14 sm:h-14
        rounded-full
        bg-[#91C83E]
        border-2 border-[#102F59]
        shadow-lg shadow-[#102F59]/20
        hover:bg-[#102F59]
        hover:border-[#91C83E]
        hover:scale-110
        transition-all
        duration-300
        cursor-pointer
      "
    >
      <FaWhatsapp className="text-3xl sm:text-4xl text-white" />
    </a>
  );
};

export default FloatingWhatsApp;
