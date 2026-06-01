"use client";

import { useEffect, useState } from "react";
import { ChevronDoubleUpIcon } from "@heroicons/react/24/outline";

interface ScrollToTopProps {
  textColor: string;
  bgColor: string;
  hoverColor: string;
}

const ScrollToTopButton = ({
  textColor,
  bgColor,
  hoverColor,
}: ScrollToTopProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      window.scrollY > 500 ? setIsVisible(true) : setIsVisible(false);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    isVisible &&
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
  };

  return (
    <button
      className={`w-[3em] fixed bottom-10 right-4 rounded-full p-2 outline-none transition-all duration-300 z-50 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      style={{ color: bgColor, backgroundColor: textColor } as React.CSSProperties}
      onClick={scrollToTop}
      onMouseOver={(e) => {e.currentTarget.style.backgroundColor = hoverColor; e.currentTarget.style.color = textColor}}
      onMouseOut={(e) => {e.currentTarget.style.backgroundColor = textColor ; e.currentTarget.style.color = bgColor}}
    >
      <ChevronDoubleUpIcon />
    </button>
  );
};

export default ScrollToTopButton;
