import Image from "next/image";
import FooterTitle from "./FooterTitle";
import FooterList from "./FooterList";
import { useWebsite } from "@/contexts/WebsiteContext";

const medSos = [
  {
    icon: "/img/twitter.svg",
    href: "http://twitter.com/STISJKT",
    text: "@STISJKT",
  },
  {
    icon: "/img/yt.svg",
    href: "https://www.youtube.com/channel/UCwmpr4lmrApoGRpq4TcmsvA",
    text: "Politeknik Statistika STIS",
  },
  {
    icon: "/img/ig.svg",
    href: "https://www.instagram.com/polstatstis/",
    text: "@polstatstis",
  },
  {
    icon: "/img/fb.svg",
    href: "https://www.facebook.com/PolstatSTIS/",
    text: "Sekolah Tinggi Ilmu Statistik (STIS)",
  },
];

const contacts = [
  {
    icon: "/img/location.svg",
    href: "https://goo.gl/maps/az5MAbFFxCu/",
    text: "Jalan Otto Iskandardinata No. 64C, Jakarta Timur 13330",
  },
  {
    icon: "/img/mail.svg",
    href: "mailto:helpdesk.semnas@stis.ac.id",
    text: "helpdesk.semnas@stis.ac.id",
  },
];

interface FooterProps {
  imageLink: string;
  webYear: string;
}

export default function Footer({ imageLink, webYear }: FooterProps) {
  const { currentWebsite } = useWebsite();
  const palet = currentWebsite?.attributes.palet_warna.data.attributes;

  const bgColor    = palet?.text_color;        
  const textColor  = palet?.background_color;  
  const accentColor = palet?.highlight_color;  

  const borderStyle = `1px solid ${accentColor ? accentColor + '44' : 'rgba(255,255,255,0.15)'}`;

  return (
    <footer
      id="footer"
      className="relative overflow-hidden"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      {/* Main content grid */}
      <div className="container mx-auto px-6 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-start">

          {/* Column 1: Logo & tagline */}
          <div className="flex flex-col items-center md:items-start gap-4">
            {imageLink && (
              <Image
                alt="logo semnas"
                src={process.env.NEXT_PUBLIC_IMAGE_BASE_URL + imageLink}
                width={180}
                height={60}
                priority
                className="object-contain"
              />
            )}
            <p className="text-sm opacity-70 leading-relaxed text-center md:text-left" style={{ color: textColor }}>
              Seminar Nasional Politeknik Statistika STIS {webYear}
            </p>
          </div>

          {/* Column 2: Media Sosial */}
          <div>
            <FooterTitle title="Media Sosial" bgColor={accentColor} />
            <FooterList
              items={medSos}
              bgColor={accentColor ? accentColor + '22' : 'transparent'}
              iconColor={accentColor || '#f79039'}
              textColor={textColor}
            />
          </div>

          {/* Column 3: Kontak Kami */}
          <div>
            <FooterTitle title="Kontak Kami" bgColor={accentColor} />
            <FooterList
              items={contacts}
              bgColor={accentColor ? accentColor + '22' : 'transparent'}
              iconColor={accentColor || '#f79039'}
              textColor={textColor}
            />
          </div>

        </div>
      </div>

      {/* Bottom copyright bar */}
      <div
        className="py-4 text-center text-sm opacity-60"
        style={{ borderTop: borderStyle, color: textColor }}
      >
        <span>&#169; {webYear} Tim TIK Semnas &mdash; Politeknik Statistika STIS</span>
      </div>
    </footer>
  );
}


