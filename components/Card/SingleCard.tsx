import Image from "next/image";

export default function SingleCard() {
  return (
    <div className="rounded-md shadow-lg flex flex-col bg-white">
      <Image src={"/img/poisson.png"} alt={""} width={200} height={200} />
      <div className="flex flex-col justify-center items-center">
        <h2>Dokumentasi</h2>
        <a className="bg-hijau rounded-lg ">Lihat Selengkapnya</a>
      </div>
    </div>
  );
}
