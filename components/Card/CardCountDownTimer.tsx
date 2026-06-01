"use client";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
interface CountdownProps {
  tanggalRilis: string;
}

const CardCountDownTimer: React.FC<CountdownProps> = ({ tanggalRilis }) => {
  const router = useRouter();
  const [siswaWaktu, setSiswaWaktu] = useState({
    hari: 0,
    jam: 0,
    menit: 0,
    detik: 0,
  });

  useEffect(() => {
    const calculateAndupdateTime = () => {
      const difference = +new Date(tanggalRilis) - +new Date();
      let siswaWaktuTemp: any = {};

      if (difference >= 0) {
        siswaWaktuTemp = {
          hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
          jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
          menit: Math.floor((difference / 1000 / 60) % 60),
          detik: Math.floor((difference / 1000) % 60),
        };
      } else {
        return router.replace("/");
      }
      setSiswaWaktu(siswaWaktuTemp);
    };

    calculateAndupdateTime();
    const timerId = setInterval(calculateAndupdateTime, 1000);

    return () => clearInterval(timerId);
  }, [tanggalRilis]);

  const units = [
    { label: "HARI", value: siswaWaktu.hari },
    { label: "JAM", value: siswaWaktu.jam },
    { label: "MENIT", value: siswaWaktu.menit },
    { label: "DETIK", value: siswaWaktu.detik },
  ];

  return (
    <div className="countdown-container flex flex-row items-center justify-center sm:gap-6 gap-3">
      {units.map((unit, index) => (
        <React.Fragment key={unit.label}>
          <div className="flex flex-col items-center">
            <p className="font-bold sm:text-8xl text-4xl leading-none text-[#f79039] drop-shadow-[0_4px_12px_rgba(61,79,34,0.15)] font-montserrat">
              {String(unit.value).padStart(2, "0")}
            </p>
            <span className="uppercase text-[11px] sm:text-xs tracking-[0.2em] text-[#f79039] mt-2 font-cerebri font-medium">
              {unit.label}
            </span>
          </div>
          {index < units.length - 1 && (
            <div className="sm:text-[60px] text-4xl text-[#f79039] mb-6 font-bold flex items-center h-full opacity-70">
              :
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default CardCountDownTimer;
