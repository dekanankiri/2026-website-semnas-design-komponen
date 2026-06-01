import React from "react";

interface Props {
  title: string;
  bgColor?: string;
}

const FooterTitle: React.FC<Props> = ({ title, bgColor }) => {
  return (
    <div className="mb-4">
      <h2 className="text-base font-bold tracking-wide uppercase mb-2">
        {title}
      </h2>
      <span
        className="block w-8 h-[3px] rounded-full"
        style={{ backgroundColor: bgColor }}
      ></span>
    </div>
  );
};

export default FooterTitle;
