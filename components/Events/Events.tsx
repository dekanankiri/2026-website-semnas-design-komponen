import Heading from "../Typography/Heading";
import CardEvent from "../Card/CardEvent";
import { EventData } from "@/interfaces";
import Image from "next/image";

interface EventsProps {
  cardColor: string;
  cardHighlight: string;
  textColor: string; 
  hoverColor: string;
  events: EventData;
}

export default function Events({
  cardColor,
  cardHighlight,
  hoverColor,
  textColor,
  events,
}: EventsProps) {
  return (
    <div className="relative" style={{ backgroundColor: textColor, paddingTop: "8rem", paddingBottom: "5rem" }}>
      

      {/* --- Decorative Floating Stars --- */}
      {/* Left center floating star */}
      <div
        className="absolute pointer-events-none z-0"
        style={{
          left: "10px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "200px",
          height: "200px",
          opacity: 0.45,
        }}
      >
        <Image
          src="/img/26/2026_element5.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Right center floating star */}
      <div
        className="absolute pointer-events-none z-0"
        style={{
          right: "10px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "200px",
          height: "200px",
          opacity: 0.45,
        }}
      >
        <Image
          src="/img/26/2026_element5.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Small accent top-left */}
      <div
        className="absolute pointer-events-none z-0"
        style={{
          left: "5%",
          top: "6%",
          width: "90px",
          height: "90px",
          opacity: 0.25,
        }}
      >
        <Image
          src="/img/26/2026_element5.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Small accent top-right */}
      <div
        className="absolute pointer-events-none z-0"
        style={{
          right: "5%",
          top: "6%",
          width: "90px",
          height: "90px",
          opacity: 0.25,
        }}
      >
        <Image
          src="/img/26/2026_element5.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Small accent bottom-left */}
      <div
        className="absolute pointer-events-none z-0"
        style={{
          left: "5%",
          bottom: "6%",
          width: "90px",
          height: "90px",
          opacity: 0.25,
        }}
      >
        <Image
          src="/img/26/2026_element5.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Small accent bottom-right */}
      <div
        className="absolute pointer-events-none z-0"
        style={{
          right: "5%",
          bottom: "6%",
          width: "90px",
          height: "90px",
          opacity: 0.25,
        }}
      >
        <Image
          src="/img/26/2026_element5.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>


      {/* --- Main Content --- */}
      <div className="event-container relative z-10">
        <div className="mb-12 lg:mb-24 relative">
          <Heading text="RANGKAIAN KEGIATAN" textColor={cardColor} bgColor={hoverColor} />
        </div>
        <div className="event-wrapper">
          {events.attributes.kegiatan.map((item) => (
            <CardEvent
              key={item.id}
              alt={item.nama}
              date={item.tanggal}
              link={item.url}
              src={item.gambar.data.attributes.url}
              title={item.nama}
              bgColor={cardColor}
              is_active={item.is_active}
              target={item.url_target}
              textColor={textColor}
              highlight={hoverColor}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
