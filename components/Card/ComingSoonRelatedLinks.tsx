import Image from "next/image";

interface LinkData {
  src: string;
  alt: string;
  href: string;
  title: string;
}

const links: LinkData[] = [
  {
    src: "/img/world-wide-web.png",
    alt: "SEMNAS 2023",
    href: "https://semnas.stis.ac.id/2023",
    title: "SEMNAS Tahun 2023",
  },
  {
    src: "/img/clapperboard.png",
    alt: "Youtube",
    href: "https://www.youtube.com/watch?v=mgfeR5CQuOo",
    title: "Dokumentasi SEMNAS 2023",
  },
  {
    src: "/img/instagram.png",
    alt: "Instagram",
    href: "https://www.instagram.com/polstatstis?igsh=cWhleGx1OHptbm1z",
    title: "@polstatstis",
  },
  {
    src: "/img/youtube.png",
    alt: "Youtube",
    href: "https://www.youtube.com/@PoliteknikStatistikaSTIS",
    title: "Politeknik Statistika STIS",
  },
  {
    src: "/img/fb.png",
    alt: "Youtube",
    href: "https://www.facebook.com/PolstatSTIS/",
    title: "@Sekolah Tinggi Ilmu Statistik",
  },
  {
    src: "/img/x-space.png",
    alt: "Youtube",
    href: "https://twitter.com/STISJKT",
    title: "@STISJKT",
  },
];

const ComingSoonRelatedLinks: React.FC = () => {
  return (
    <div className="link-container flex flex-wrap sm:gap-8 gap-x-6 gap-y-2 items-center sm:justify-center justify-left pl-8 sm:pl-0">
      {links.map((link, index) => (
        <div key={index} className="link flex flex-row gap-2 items-center justify-start">
          <div className="icon bg-white rounded-full p-1.5 hover:bg-oren-300 cursor-pointer transition duration-300">
            <a href={link.href} target="_blank" title={link.title}>
              <Image src={link.src} alt={link.alt} width={20} height={20} />
            </a>
          </div>
          <a
            href={link.href}
            target="_blank"
            title={link.title}
            className="rounded-lg hover:text-oren-300 transition duration-300 text-sm"
          >
            {link.title}
          </a>
        </div>
      ))}
    </div>
  );
};

export default ComingSoonRelatedLinks;
