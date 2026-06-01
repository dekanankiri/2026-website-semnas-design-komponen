import Image from "next/image";
import Heading from "../Typography/Heading";
import SupportLogo from "./SupportLogo";

const support = [
  {
    link: "https://stis.ac.id/",
    title: "Politeknik Statistika STIS",
    alt: "Polstat STIS",
    src: "/img/stis.png",
    width: 100,
    height: 100,
  },
  {
    link: "https://bps.go.id/",
    title: "BPS (Badan Pusat Statistik)",
    alt: "BPS",
    src: "/img/bps.svg",
    width: 100,
    height: 100,
  },
  {
    link: "http://www.isi-indonesia.org/",
    title: "ISI (Ikatan Statistisi Indonesia)",
    alt: "ISI",
    src: "/img/isi.png",
    width: 250,
    height: 250,
  },
  {
    link: "https://forstat.org/",
    title: "FORSTAT (Forum Pendidikan Tinggi Statistika)",
    alt: "FORSTAT",
    src: "/img/forstat.png",
    width: 250,
    height: 250,
  },
];

export default function Support(props: {
  borderColor: string;
  textColor: string;
  hoverColor: string;
}) {
  return (
    <div className="py-16 bg-opacity-[35%]">
      <Heading
        text="Diselenggarakan Oleh"
        textColor={props.textColor}
        bgColor={props.hoverColor}
      />
      <div
        className="flex items-center justify-center flex-col md:flex-row m-5 bg-white border-2 shadow-xl mx-auto rounded-3xl w-max h-max px-4 py-3 gap-2 mt-12 lg:mt-16"
        style={{ borderColor: props.borderColor }}
      >
        {support.map((item) => (
          <SupportLogo
            key={item.title}
            link={item.link}
            title={item.title}
            alt={item.alt}
            src={item.src}
            width={item.width}
            height={item.height}
          />
        ))}
      </div>
    </div>
  );
}
