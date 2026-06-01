import React from "react";

interface PedomanTabProps {
  content: string;
  textColor: string;
}

const PedomanTab: React.FC<PedomanTabProps> = ({ content, textColor }) => {
  return (
    <div
      className="p-4 rounded-lg text-sm md:text-base lg:text-lg"
      id="pedoman-body"
      aria-labelledby="pedoman-tab"
      style={{ color: textColor }}
      dangerouslySetInnerHTML={{ __html: content }}
    ></div>
  );
};

export default PedomanTab;
