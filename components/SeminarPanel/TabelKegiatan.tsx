import React from "react";

interface SusunanAcara {
  id: number;
  waktu: string;
  durasi: number;
  kegiatan: string;
}

interface TabelKegiatanProps {
  susunanAcara: SusunanAcara[];
  headerColor: string;
  headerTextColor: string;
  bgColor: string;
  textColor: string;
}

export default function TabelKegiatan({
  susunanAcara,
  bgColor,
  headerColor,
  headerTextColor,
  textColor,
}: TabelKegiatanProps) {

  console.log(susunanAcara);
  
  return (
    <div className="relative overflow-x-auto rounded-sm">
      <table
        className="w-full text-sm lg:text-lg text-left"
        style={{ color: headerTextColor }}
      >
        <thead
          className="text-xs lg:text-lg lg:text-center text-base"
          style={{ backgroundColor: headerColor }}
        >
          <tr>
            <th scope="col" className="px-6 py-3">
              Waktu (WIB)
            </th>
            <th scope="col" className="px-6 py-3">
              Durasi (Menit)
            </th>
            <th scope="col" className="px-6 py-3">
              Kegiatan
            </th>
          </tr>
        </thead>
        <tbody>
          {susunanAcara.length > 0 && susunanAcara.map((item) => (
            <tr
              key={item.id}
              className="border-b"
              style={{ backgroundColor: bgColor, color: textColor }}
            >
              <td className="px-6 py-4 font-medium whitespace-nowrap">
                {item.waktu}
              </td>
              <td className="px-6 py-4 text-center">{item.durasi}</td>
              <td className="px-6 py-4">{item.kegiatan}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
