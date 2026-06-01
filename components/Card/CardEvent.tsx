import Link from "next/link";
import React from "react";

const CardEvent = (props: {
  src: string | any;
  alt: string;
  title: string;
  date: string;
  link: string;
  is_active: boolean;
  target: string;
  bgColor: string;
  textColor: string;
  highlight: string;
}) => {
  return (
    <div className="event-card" style={{ backgroundColor: props.bgColor }}>
      <img
        className="event-card-img"
        src={process.env.NEXT_PUBLIC_IMAGE_BASE_URL + props.src}
        alt={props.alt}
      />
      <div className="flex flex-col items-center justify-between h-[45%] px-8">
        <div>
          <div className="event-card-title" style={{ color: props.textColor }}>
            <p>{props.title}</p>
          </div>
          <div className="event-card-date" style={{ color: props.textColor }}>
            <p>{props.date}</p>
          </div>
        </div>
        {props.is_active && (
          <div className="event-card-button">
            <Link
              target={props.target}
              className="event-info-btn cursor-pointer transition-all duration-200"
              href={props.link}
              style={{ backgroundColor: props.highlight, color: props.bgColor }}
              onMouseOver={(e) => {
                e.currentTarget.style.filter = "brightness(85%)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = "brightness(100%)";
              }}
            >
              <p>Selengkapnya</p>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CardEvent;
