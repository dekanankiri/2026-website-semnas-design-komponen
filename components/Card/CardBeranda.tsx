import Link from "next/link";
import EastIcon from "@mui/icons-material/East";
export default function CardBeranda() {
  return (
    <div className="text-center mx-auto xs:w-max md:h-max flex flex-col justify-center items-center px-[2rem] md:px-[7.5rem] rounded-[3rem] opacity-90 text-coklat text-2xl md:text-4xl lg:text-5xl">
      <p className="font-bold font-nimbus">SEMINAR NASIONAL</p>
      <p className="italic font-bold font-junicode">OFFICIAL STATISTICS</p>
      <p className="font-bold font-nimbus">2023</p>

      {/* <Link
        href="/seminar-panel"
        // component="button"
        // variant="body2"
        className="text-[1.5rem] px-2 py-1 mt-3 rounded-lg text-hijau bg-coklat hover:bg-coklat-100 hover:text-hijau hover:scale-105 transition duration-300"
      >
        Seminar Panel <EastIcon />
      </Link> */}
    </div>
  );
}
