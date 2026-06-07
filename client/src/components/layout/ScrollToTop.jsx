import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@heroicons/react/24/solid"; // sleek arrow icon

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="
            fixed bottom-6 right-6
            w-12 h-12
            flex items-center justify-center
            rounded-full
            bg-[#22f0c8]
            text-black
            shadow-[0_0_15px_#22f0c8]
            hover:bg-[#1ddbb5]
            transition
            z-50
          "
        >
          <ArrowUpIcon className="w-6 h-6" />
        </button>
      )}
    </>
  );
}
