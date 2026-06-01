import Image from "next/image";
import CardCountDownTimer from "./CardCountDownTimer";
import ComingSoonFooter from "./ComingSoonFooter";
import Layout from "../Layout";
import React from "react";

export default function CardComingSoonPage() {
  const tanggalRilis = process.env.NEXT_PUBLIC_RELEASE_DATE || "2026-06-02";


  return (
    <>
      <Layout
        title="COMING SOON"
        bgColor="#fff3d5"
        textColor="#556b2f"
        hoverColor="#f79039"
        borderColor="#c8b98a"
      >
        <div
          className="min-h-screen w-screen relative flex flex-col font-sans justify-center items-center"
          style={{
            background:
              "linear-gradient(180deg, #fffdf5 0%, #fff8e7 30%, #fdf0cc 60%, #f7e5b0 85%, #f0d898 100%)",
          }}
        >
          {/* Background Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            {/* element_lineup: multiply blend for light bg */}
            <Image
              src="/img/26/element_lineup.png"
              alt=""
              aria-hidden="true"
              width={1920}
              height={600}
              className="absolute left-0 w-full object-cover object-bottom anim-float-slow"
              style={{
                mixBlendMode: "multiply",
                filter:
                  "invert(1) hue-rotate(180deg) brightness(1.1) contrast(1.3)",
                opacity: 0.8,
                height: "58%",
                bottom: "-55px",
                WebkitMaskImage:
                  "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 25%, rgba(0,0,0,0.4) 55%, transparent 100%)",
                maskImage:
                  "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 25%, rgba(0,0,0,0.4) 55%, transparent 100%)",
              }}
            />

            {/* Warm orange radial glow at the bottom for depth */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "100%",
                height: "40%",
                background:
                  "radial-gradient(ellipse at 50% 100%, rgba(247,144,57,0.18) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Top Left Logo */}
          <div className="absolute top-6 left-6 sm:left-10 flex items-center gap-3 z-20">
            <Image
              src="/img/26/2026_logo+tulisanOrange.png"
              alt="Logo Semnas"
              width={1500}
              height={1500}
              className="w-40 h-auto sm:w-56 sm:h-auto object-contain"
            />
          </div>

          {/* Main Content Area */}
          <div className="relative z-10 flex flex-col items-center w-full px-4 -mt-16">
            {/* Call for Paper */}
            <h1 className="font-montserrat font-semibold text-4xl sm:text-5xl md:text-[60px] text-[#3d4f22] tracking-wide mb-4">
              Call for <span className="text-[#f79039]">Paper</span>
            </h1>

            {/* Subtitle */}
            <div className="font-montserrat text-[#556b2f] italic text-center flex flex-col mb-12">
              <span className="font-semibold mb-1 text-sm md:text-xl">
                Official Statistics di Era Uncertainly Economy:
              </span>
              <span className="font-medium text-[10px] md:text-lg">
                Peran Data Science dalam Memahami Dinamika Struktur Ekonomi
              </span>
            </div>

            {/* Countdown Timer */}
            <div className="w-full flex justify-center mb-16">
              <CardCountDownTimer tanggalRilis={tanggalRilis} />
            </div>

            {/* Footer Capsule */}
            <div className="bg-[#fcfaf2] rounded-full px-10 py-3 shadow-md border border-[#e8dcb3]/40">
              <ComingSoonFooter />
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
