import React from "react";

interface TimelineItemProps {
  date: string;
  desc: string;
  index: number;
  note?: string;
  textColor?: string;
  highlightColor?: string;
}

const handleDate = (dateString: string) => {
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', options);
}

const TimelineItem: React.FC<TimelineItemProps> = ({ date, desc, index, note, textColor, highlightColor }) => {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative flex w-full items-center min-h-[80px] my-2 md:my-0 pl-12 md:pl-0">

      {/* Node Dot — center on desktop, left on mobile */}
      <div
        className="absolute left-[-7px] md:left-1/2 top-1/2 -translate-y-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full z-20 shadow"
        style={{ backgroundColor: highlightColor || '#E17E23' }}
      ></div>

      {/* LEFT side — date + content for even index */}
      <div className={`hidden md:block w-1/2 ${isLeft ? 'pr-12 text-right' : 'opacity-0 pointer-events-none'}`}>
        {isLeft && (
          <>
            <p className="text-lg lg:text-xl font-bold" style={{ color: highlightColor }}>
              {handleDate(date)}
            </p>
            <p className="text-sm md:text-base font-medium mt-0.5" style={{ color: textColor }}>
              {desc}
            </p>
            {note && (
              <p className="text-xs md:text-sm italic opacity-70 mt-0.5" style={{ color: textColor }}>
                {note}
              </p>
            )}
          </>
        )}
      </div>

      {/* RIGHT side — date + content for odd index */}
      <div className={`hidden md:block w-1/2 ${!isLeft ? 'pl-12 text-left' : 'opacity-0 pointer-events-none'}`}>
        {!isLeft && (
          <>
            <p className="text-lg lg:text-xl font-bold" style={{ color: highlightColor }}>
              {handleDate(date)}
            </p>
            <p className="text-sm md:text-base font-medium mt-0.5" style={{ color: textColor }}>
              {desc}
            </p>
            {note && (
              <p className="text-xs md:text-sm italic opacity-70 mt-0.5" style={{ color: textColor }}>
                {note}
              </p>
            )}
          </>
        )}
      </div>

      {/* MOBILE fallback: always show on right of line */}
      <div className="md:hidden w-full">
        <p className="text-base font-bold" style={{ color: highlightColor }}>
          {handleDate(date)}
        </p>
        <p className="text-sm font-medium mt-0.5" style={{ color: textColor }}>
          {desc}
        </p>
        {note && (
          <p className="text-xs italic opacity-70 mt-0.5" style={{ color: textColor }}>
            {note}
          </p>
        )}
      </div>
    </div>
  );
};

export default TimelineItem;



