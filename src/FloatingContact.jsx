
import { FaPhoneAlt } from "react-icons/fa";

const FloatingCall = () => {
  return (
    <a
      href="tel:040-4006 4798"
      aria-label="Call Factpro India Private Limited"
      className="
        fixed bottom-23 right-6 z-50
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
      <FaPhoneAlt className="text-xl sm:text-2xl text-white" />
    </a>
  );
};

export default FloatingCall;
