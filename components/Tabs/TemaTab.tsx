import React from "react";

interface TemaTabProps {
  tema: string;
  description: string;
  textColor: string;
  bgColor: string;
  subTema: string;
}

const TemaTab: React.FC<TemaTabProps> = ({
  tema,
  description,
  subTema,
  textColor,
  bgColor,
}) => {
  return (
    <div
      className="p-4 text-sm rounded-lg"
      id="tema-body"
      role="tabpanel"
      aria-labelledby="tema-tab"
    >
      <div
        className="mb-5"
        style={{ color: textColor }}
        dangerouslySetInnerHTML={{ __html: description }}
      />
      <div className="flex flex-col">
        <div className="flex flex-col mb-5 border rounded-lg md:flex-row">
          <div
            className="flex items-center w-full p-5 font-bold md:w-1/5"
            style={{ backgroundColor: bgColor }}
          >
            <p
              className="inline-block w-full text-lg text-center"
              style={{ color: textColor }}
            >
              TEMA
            </p>
          </div>
          <div
            className="w-full p-5 text-sm font-bold md:w-4/5 md:text-base lg:text-lg"
            style={{ color: textColor }}
            dangerouslySetInnerHTML={{ __html: tema }}
          />
        </div>
        <div className="flex flex-col border rounded-lg md:flex-row">
          <div
            className="flex items-center w-full p-5 font-bold md:w-1/5"
            style={{ backgroundColor: bgColor }}
          >
            <p
              className="inline-block w-full text-lg text-center"
              style={{ color: textColor }}
            >
              SUBTEMA
            </p>
          </div>
          <div
            className="w-full p-5 text-sm md:w-4/5 md:text-base lg:text-lg"
            style={{ color: textColor }}
            dangerouslySetInnerHTML={{ __html: subTema }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default TemaTab;
