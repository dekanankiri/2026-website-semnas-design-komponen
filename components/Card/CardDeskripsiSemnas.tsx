import Heading from "../Typography/Heading";
import Image from "next/image";

export default function CardDeskripsiSemnas() {
  return (
    <div className="overflow-x-clip">
      <div className="my-[9rem] relative">
        <Image
          alt="Mandala"
          src={"/img/mandalaHijau.png"}
          width={500}
          height={50}
          className="hidden absolute lg:inline-block -left-[10rem] top-[15rem] opacity-80"
        />
        <div className="md:flex-2">
          <div className="flex justify-center my-10">
            <div className="bg-white text-center h-max w-3/4 md:w-1/2  flex-col ">
              <Heading text="Seminar Nasional Official Statistics" />
              <p className="text-left xs:text-justify">
                Seminar Nasional Official Statistics adalah seminar ilmiah rutin
                tahunan yang telah dilaksanakan oleh Politeknik Statistika STIS
                sejak tahun 2018, yang bertujuan untuk menghasilkan pemikiran
                yang solutif terhadap berbagai tantangan di bidang official
                statistics dan isu-isu strategis nasional, serta karya-karya
                inovatif dan adaptif sebagai respons terhadap perkembangan
                teknologi informasi dan sains data. Rangkaian kegiatan Seminar
                Nasional Official Statistics diawali dengan Call For Paper,
                seminar paralel, dan seminar panel. Kegiatan ini dibuka untuk
                umum tanpa pungutan biaya apapun.
              </p>
            </div>
          </div>
        </div>
        <Image
          alt="Mandala"
          src={"/img/mandalaHijau.png"}
          width={500}
          height={50}
          className="hidden absolute lg:inline-block -right-[10rem] top-[14rem] opacity-80 "
        />
      </div>
    </div>
  );
}
