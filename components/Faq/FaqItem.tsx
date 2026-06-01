import React from "react";
import { Add, Minimize } from "@mui/icons-material";
import { FaqItemContent } from "@/interfaces/faq-interface";

interface FaqItemProps {
  title: string;
  data: FaqItemContent[] | string;
  isOpen: boolean;
  toggleAccordion: () => void;
  bgColor: string;
  borderColor: string;
  isHtml?: boolean;
}

interface TextChild {
  text: string;
  type: string;
  [key: string]: any; // Untuk properti tambahan yang mungkin ada
}

const FaqItem: React.FC<FaqItemProps> = ({
  title,
  data,
  isOpen,
  toggleAccordion,
  bgColor,
  borderColor,
}) => {
  const getHtmlContent = () => {
    if (!data) return "";

    if (typeof data === "string") return data;

    if (Array.isArray(data)) {
      let html = "";
      data.forEach((block) => {
        if (block.type === "paragraph") {
          html += `<p>${block.children
            .map((child: TextChild) => child.text)
            .join("")}</p>`;
        }
      });
      return html;
    }

    return "";
  };

  return (
    <div className="mb-4 rounded-md md:mb-2 md:p-1">
      <button
        className="flex items-center justify-between w-full px-2 py-2 text-left transition duration-300 rounded-full md:p-5"
        style={{ backgroundColor: borderColor }}
        onClick={toggleAccordion}
      >
        <div className="flex flex-wrap items-center px-3 py-2">
          <p className="text-left whitespace-normal">{`${title}`}</p>
        </div>
        <span
          className={`transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          {isOpen ? <Minimize /> : <Add />}
        </span>
      </button>
      {isOpen && (
        <p
          className="w-11/12 p-4 mx-auto text-left border-2 border-solid rounded-b-lg"
          style={{
            borderColor: borderColor,
            backgroundColor: bgColor,
          }}
          dangerouslySetInnerHTML={{ __html: getHtmlContent() }}
        ></p>
      )}
    </div>
  );
};

export default FaqItem;
