import Image from "next/image";
import React from "react";

interface Link {
  href: string;
  title: string;
  imgSrc: string;
  alt: string;
  width: number;
  className?: string;
  imgHeight?: string;
  imgClass?: string;
  imgStyle?: React.CSSProperties; // For fine-grained per-logo styling
}

const links: Link[] = [
  {
    href: "https://stis.ac.id/",
    title: "Politeknik Statistika STIS",
    imgSrc: "/img/26/logo_stis.png",
    alt: "Polstat STIS",
    width: 60,
    imgHeight: "h-6 sm:h-12 md:h-14",
    imgClass: "rounded-full",
  },
  {
    href: "https://bps.go.id/",
    title: "BPS (Badan Pusat Statistik)",
    imgSrc: "/img/26/logo_bps_v3.png",
    alt: "BPS",
    width: 60,
    imgHeight: "h-6 sm:h-12 md:h-14",
  },
  {
    href: "http://www.isi-indonesia.org/",
    title: "ISI (Ikatan Statistisi Indonesia)",
    imgSrc: "/img/26/logo_isi_2.png",
    alt: "ISI",
    width: 300,
    // ISI logo is landscape (icon + text). We crop to just the left icon using object-cover + object-left.
    imgHeight: "h-6 sm:h-12 md:h-14 w-auto flex-shrink-0",
    imgStyle: { objectFit: "cover", objectPosition: "left center" },
  },
  {
    href: "https://forstat.org/",
    title: "FORSTAT (Forum Pendidikan Tinggi Statistika)",
    imgSrc: "/img/26/logo_forstat.png",
    alt: "FORSTAT",
    width: 150,
    imgHeight: "h-6 sm:h-12 md:h-14",
  },
];

const ComingSoonFooter: React.FC = () => {
  return (
    <div className="logo-container flex justify-center gap-5 sm:gap-6 md:gap-6 items-center">
      {links.map((link, index) => (
        <React.Fragment key={index}>
          <a
            href={link.href}
            target="_blank"
            title={link.title}
            className={`hover:-translate-y-1 hover:scale-105 transition-all duration-300 drop-shadow-sm flex items-center justify-center ${link.className || ""}`}
          >
            <Image
              src={link.imgSrc}
              alt={link.alt}
              width={link.width * 1.5}
              height={60}
              className={`w-auto ${link.imgHeight ?? "h-10 sm:h-12 md:h-14"} ${link.imgClass ?? ""}`}
              style={link.imgStyle}
            />
          </a>
          {/* Vertical Divider */}
          {index < links.length - 1 && (
            <div className="hidden md:block w-px h-8 sm:h-10 bg-[#fff3d5]/40"></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default ComingSoonFooter;
