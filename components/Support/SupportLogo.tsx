import Image from "next/image";
import React from "react";

const SupportLogo = (props: {
  link: string;
  title: string;
  alt: string;
  src: string;
  width: number;
  height: number;
}) => {
  return (
    <a
      href={props.link}
      target="_blank"
      title={props.title}
      className="transform rounded-lg hover:-translate-y-2 transition duration-300"
    >
      <Image
        src={props.src}
        alt={props.alt}
        className=""
        width={props.width}
        height={props.height}
      />
    </a>
  );
};

export default SupportLogo;
