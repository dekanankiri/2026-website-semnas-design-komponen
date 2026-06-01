import React from "react";

interface PendaftaranTabProps {
  content: string;
  textColor: string;
}

const PendaftaranTab: React.FC<PendaftaranTabProps> = ({
  content,
  textColor,
}) => {
  return (
    <div
      className="p-4 rounded-lg text-sm md:text-base lg:text-lg"
      id="registrasi-body"
      role="tabpanel"
      aria-labelledby="registrasi-tab"
      style={{ color: textColor }}
      dangerouslySetInnerHTML={{ __html: content }}
    ></div>
  );
};

export default PendaftaranTab;
