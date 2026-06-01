import Image from "next/image";
import Link from "next/link";

export default function CardComingSoon() {
  return (
    <>
      <div className="bg-mandalaHijau h-[80vh] bg-center w-full">
        <div className="bg-white h-[80vh] bg-opacity-80">
          {/* <div className=" flex flex-col h-[80vh] text-center justify-center items-center ">
            <h1 className="font-bold text-4xl md:text-5xl px-5">
              Halaman ini akan segera hadir
            </h1>
            <Link
              href="/"
              className="text-2xl text-coklat hover:text-hijau bg-hijau  hover:bg-coklat duration-300 rounded-lg border-hijau-200 border-2 px-3 mt-5 "
            >
              Menuju Beranda
            </Link>
          </div> */}
        </div>
      </div>
      {/* <div className="flex min-h-[80vh] overflow-hidden align-middle">
        <div className="relative w-1/5">
          <Image
            alt="Mandala"
            src={"/img/mandalaHijau.png"}
            width={500}
            height={50}
            className="hidden absolute scale-[2.0] -left-36 -bottom-36 lg:inline-block opacity-80"
          />
        </div>
        <div className="w-3/5 text-center my-auto">
          <h1 className="font-bold text-5xl w-full">
            Halaman ini akan segera hadir
          </h1>
        </div>
        <div className="relative w-1/5">
          <Image
            alt="Mandala"
            src={"/img/mandalaHijau.png"}
            width={500}
            height={50}
            className="hidden absolute scale-[2.0] -right-36 -top-36 lg:inline-block opacity-80"
          />
        </div>
      </div> */}
    </>
  );
}
