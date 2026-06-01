import { Key } from "react";

import AccordionSingle from "./AccordionSingle";
import Globe from "../Globe/Globe";
import Gelombang from "../Gelombang/GelombangAtas";
import MixRoundSquare from "../Rounds/MixRoundSquare";
import { SeksiData } from "@/interfaces";
import { PaletWarnaData } from "@/interfaces/data.type";

interface PanitiaProps {
  data: SeksiData;
  palet: PaletWarnaData;
}

const PanitiaKomponen: React.FC<PanitiaProps> = ({ data, palet }) => {
  // create an array of objects with the id, trigger element (eg. button), and the content element

  const length = data.attributes.susunan_panitia.length;
  return (
    <div
      className="relative overflow-hidden"
      style={{ backgroundColor: palet.attributes.background_color }}
    >
      <div className="p-5 w-11/12 md:w-8/12 mx-auto py-4 grid grid-cols-1 gap-5 relative z-10">
        <h1 className="uppercase font-extrabold text-2xl text-center md:text-4xl">
          susunan{" "}
          <span
            className=""
            style={{ color: palet.attributes.highlight_color }}
          >
            panitia
          </span>
        </h1>
        <AccordionSingle
          resps={data.attributes.susunan_panitia.slice(0, 4)}
          backgroundColor={palet.attributes.background_color}
          borderColor={palet.attributes.border_color}
          buttonColor={palet.attributes.highlight_color}
          textColor={palet.attributes.text_color}
        />
        <AccordionSingle
          resps={data.attributes.susunan_panitia.slice(4, 8)}
          backgroundColor={palet.attributes.background_color}
          borderColor={palet.attributes.border_color}
          buttonColor={palet.attributes.highlight_color}
          textColor={palet.attributes.text_color}
        />
      </div>
      <div className="w-11/12 md:w-8/12 mx-auto px-5 py-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 justify-between">
          <AccordionSingle
            resps={data.attributes.susunan_panitia.slice(
              8,
              (length - 8) / 2 + 8
            )}
            backgroundColor={palet.attributes.background_color}
            borderColor={palet.attributes.border_color}
            buttonColor={palet.attributes.highlight_color}
            textColor={palet.attributes.text_color}
          />
          <AccordionSingle
            resps={data.attributes.susunan_panitia.slice(
              (length - 8) / 2 + 8,
              length
            )}
            backgroundColor={palet.attributes.background_color}
            borderColor={palet.attributes.border_color}
            buttonColor={palet.attributes.highlight_color}
            textColor={palet.attributes.text_color}
          />
        </div>
      </div>
      <div className="absolute z-0 w-[80vw] max-w-[600px] -top-32 -right-32 md:-top-80 md:-right-80">
        <Globe />
      </div>
      {/* <div className="absolute bottom-0 left-0 rotate-180 w-full">
        <Gelombang />
      </div> */}
      <div className="absolute hidden md:block top-0 left-0 xl:top-24">
        <MixRoundSquare />
      </div>
    </div>
  );
};

export default PanitiaKomponen;
