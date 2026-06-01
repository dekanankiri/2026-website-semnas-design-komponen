import React, { FC, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { HeroData } from "@/interfaces/hero-interface";
import { fetchHeroes } from "@/libs/api";
import { useWebsite } from "@/contexts/WebsiteContext";

interface HeroProps {
  year?: string;
  heroData?: HeroData;
}

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "";

const Hero: FC<HeroProps> = ({ year, heroData: initialHeroData }) => {
  const [heroData, setHeroData] = useState<HeroData | null>(
    initialHeroData || null
  );
  const [loading, setLoading] = useState<boolean>(!initialHeroData);
  const { currentWebsite } = useWebsite();

  const openDate = new Date(
    process.env.NEXT_PUBLIC_OPEN_REGISTRATION_DATE || "2026-06-02T01:00:00"
  );
  const closeDate = new Date(
    process.env.NEXT_PUBLIC_CLOSE_REGISTRATION_DATE || "2026-08-30T19:00:00"
  );
  const currentdate = new Date();

  useEffect(() => {
    if (!initialHeroData && year) {
      const getHeroData = async () => {
        try {
          const data = await fetchHeroes(year);
          if (data && data.length > 0) {
            setHeroData(data[0]);
          }
        } catch (error) {
          console.error("Error fetching hero data:", error);
        } finally {
          setLoading(false);
        }
      };
      getHeroData();
    }
  }, [year, initialHeroData]);



  if (loading) {
    return <div className="min-h-[80vh] flex items-center justify-center">Loading...</div>;
  }

  const paletWarna = currentWebsite?.attributes?.palet_warna?.data?.attributes;
  const highlightColor = paletWarna?.highlight_color || "#D96B00"; 
  const textColor = paletWarna?.text_color || "#3B4A1A"; 



  return (
    <div
      className="relative w-full overflow-hidden flex flex-col items-center justify-center"
      style={{ minHeight: "88vh", backgroundColor: paletWarna?.background_color || "#FFF3D5" }}
    >

      {/* ── Top-right wave (Element 3) ── */}
      <img
        src="/img/26/2026_element3.png"
        alt=""
        className="absolute pointer-events-none select-none anim-drift"
        style={{
          right: "0",
          top: "0",
          width: "clamp(350px, 45vw, 650px)",
          opacity: 0.75,
          zIndex: 1,
          filter: "brightness(0) saturate(100%) invert(68%) sepia(31%) saturate(2360%) hue-rotate(340deg) brightness(101%) contrast(93%)",
        }}
      />

      {/* ── Top-left wave (Element 3 flipped) ── */}
      <img
        src="/img/26/2026_element3.png"
        alt=""
        className="absolute pointer-events-none select-none anim-drift-alt"
        style={{
          left: "0",
          top: "0",
          width: "clamp(350px, 45vw, 650px)",
          opacity: 0.75,
          zIndex: 1,
          transform: "scaleX(-1)",
          filter: "brightness(0) saturate(100%) invert(68%) sepia(31%) saturate(2360%) hue-rotate(340deg) brightness(101%) contrast(93%)",
        }}
      />

      {/* ── Green hill ellipse – bottom ── */}
      <svg
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        viewBox="0 0 516 180"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "min(35vh, 280px)", position: "absolute", bottom: 0, zIndex: 3 }}
      >
        <ellipse cx="257.5" cy="175" rx="290" ry="145" fill={textColor} />
      </svg>

      {/* ── Centered title block – sits above the green hill ── */}
      <div
        className="relative flex flex-col items-center justify-center pointer-events-none w-full px-4"
        style={{ paddingBottom: "22vh", zIndex: 10 }}
      >


        {/* Main headline */}
        <h1
          className="uppercase text-center font-black font-montserrat"
          style={{
            fontSize: "clamp(2rem, 5.5vw, 4.5rem)",
            lineHeight: 1.1,
            color: textColor,
            letterSpacing: "0.02em",
          }}
        >
          {heroData?.attributes?.title ? heroData.attributes.title.replace(/<[^>]*>?/gm, '') : "SEMINAR NASIONAL"}
        </h1>

        {/* Official statistics label */}
        <p
          className="uppercase text-center font-bold font-cerebri italic"
          style={{
            fontSize: "clamp(1.5rem, 4.2vw, 3.5rem)",
            letterSpacing: "0.05em",
            color: textColor,
            marginBottom: "0.5rem",
          }}
        >
          {heroData?.attributes?.subtitle ? heroData.attributes.subtitle.replace(/<[^>]*>?/gm, '') : "OFFICIAL STATISTICS"}
        </p>

        {/* Year */}
        <p
          className="text-center font-black font-montserrat"
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            lineHeight: 1,
            color: highlightColor,
            letterSpacing: "0.02em",
            marginBottom: "2rem",
          }}
        >
          {year || "2026"}
        </p>

        {/* CTA button – re-enable pointer events */}
        <div className="pointer-events-auto font-cerebri">
          {(currentdate > openDate && currentdate < closeDate) ? (
            <Link
              href={"https://prosiding.stis.ac.id/index.php/semnasoffstat"}
              target="_blank"
              className="transition-colors duration-200 block"
              style={{
                backgroundColor: highlightColor,
                color: paletWarna?.background_color || "#fff3d5",
                fontSize: "clamp(0.85rem, 1.4vw, 1.1rem)",
                fontWeight: 700,
                padding: "0.6em 2em",
                borderRadius: "999px",
                letterSpacing: "0.05em",
                boxShadow: "0 2px 10px rgba(217,107,0,0.3)",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.filter = "brightness(85%)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.filter = "brightness(100%)")
              }
            >
              Daftar Sekarang
            </Link>
          ) : (
            <div
              className="cursor-not-allowed border-2"
              style={{
                color: textColor,
                borderColor: textColor,
                fontSize: "clamp(0.85rem, 1.4vw, 1.1rem)",
                fontWeight: 700,
                padding: "0.6em 2em",
                borderRadius: "999px",
                letterSpacing: "0.05em",
                opacity: 0.6,
              }}
            >
              Pendaftaran Ditutup
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hero;
