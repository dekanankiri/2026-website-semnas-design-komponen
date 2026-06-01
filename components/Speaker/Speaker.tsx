import Heading from "../Typography/Heading";
import Image from "next/image";
import CardSpeaker from "./CardSpeaker";
import { SpeakerPerson } from "@/interfaces/speaker-interface";
import { useWebsite } from "@/contexts/WebsiteContext";

interface SpeakerProps {
  keynote: SpeakerPerson;
  invited: SpeakerPerson[];
  moderator: SpeakerPerson[]
}

export default function Speaker({ keynote, invited, moderator }: SpeakerProps) {
  const { currentWebsite } = useWebsite();
  const palet = currentWebsite?.attributes.palet_warna.data.attributes;

  const bgColor = palet?.text_color;          
  const textColor = palet?.background_color;  
  const accentColor = palet?.highlight_color;  

  return (
    <div
      className="pt-24 pb-16 relative mt-12 lg:mt-0 overflow-hidden"
      style={{ backgroundColor: bgColor }}
    >
      {/* Seamless Wave Transition from Cream Timeline to Green Speaker */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[50px] md:h-[80px]">
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            style={{ fill: bgColor }}
          ></path>
        </svg>
      </div>

      {/* Decorative Floating Element 6 */}
      <div
        className="absolute pointer-events-none z-0 anim-float"
        style={{ right: "0%", top: "20%", width: "350px", height: "350px", opacity: 0.35 }}
      >
        <Image src="/img/26/2026_element6.png" alt="" fill className="object-contain" />
      </div>
      <div
        className="absolute pointer-events-none z-0 anim-pulse-glow"
        style={{ left: "-5%", bottom: "10%", width: "250px", height: "250px", opacity: 0.40 }}
      >
        <Image src="/img/26/2026_element6.png" alt="" fill className="object-contain" />
      </div>

      <div className="relative z-10 container mx-auto">
        <Heading text="Keynote Speaker" textColor={textColor} bgColor={accentColor} />
        <div className="flex flex-row flex-wrap justify-center items-start py-8 gap-8 relative z-10">
          <CardSpeaker
            nama={keynote?.nama}
            jabatan={keynote?.instansi!}
            topic={keynote?.topik}
            imageLink={keynote?.gambar?.data?.attributes?.url}
            key={keynote?.nama}
            borderColor={accentColor}
            textColor={textColor}
          />
        </div>

        <Heading text="Invited Speaker" textColor={textColor} bgColor={accentColor} />
        <div className="flex flex-row flex-wrap justify-center items-start py-8 gap-8 relative z-10">
          {invited?.map((speaker) => (
            <CardSpeaker
              key={speaker?.nama}
              nama={speaker?.nama}
              jabatan={speaker?.instansi!}
              topic={speaker?.topik}
              imageLink={speaker?.gambar?.data?.attributes?.url}
              borderColor={accentColor}
              textColor={textColor}
            />
          ))}
        </div>

        <Heading text="Moderator" textColor={textColor} bgColor={accentColor} />
        <div className="flex flex-row flex-wrap justify-center items-start py-8 gap-8 relative z-10">
          {moderator?.map((speaker) => (
            <CardSpeaker
              key={speaker?.nama}
              nama={speaker?.nama}
              jabatan={speaker?.instansi!}
              topic={speaker?.topik}
              imageLink={speaker?.gambar?.data?.attributes?.url}
              borderColor={accentColor}
              textColor={textColor}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

