import React from "react";
import Heading from "../Typography/Heading";
import TimelineItem from "./TimelineItem";
import Image from "next/image";
import {
  TimelineItemData,
  TimelineData,
} from "@/interfaces/timeline-interface";
import { useWebsite } from "@/contexts/WebsiteContext";

interface TimelineProps {
  TimelineData: TimelineData[];
}

const Timeline: React.FC<TimelineProps> = ({ TimelineData }) => {
  const { currentWebsite } = useWebsite();
  
  const allTimelineItems = TimelineData.flatMap(item => item.attributes.timeline);

  return (
    <div 
      className="py-12 md:py-16 relative overflow-hidden"
      style={{ backgroundColor: currentWebsite?.attributes.palet_warna.data.attributes.background_color || '#fff3d5' }}
    >
      
      {/* --- Seamless Wave Transition --- */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[50px] md:h-[80px]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" style={{ fill: currentWebsite?.attributes.palet_warna.data.attributes.text_color || '#05516A' }}></path>
        </svg>
      </div>

      {/* --- Decorative Floating Elements --- */}
      {/* Background Halftone (element1) - slow float */}
      <div
        className="absolute pointer-events-none z-0 anim-float-slow"
        style={{
          left: "-10%",
          top: "15%",
          width: "450px",
          height: "450px",
          opacity: 0.15,
        }}
      >
        <Image src="/img/26/2026_element1.png" alt="" fill className="object-contain" />
      </div>

      {/* Right floating star (element5) - regular float */}
      <div
        className="absolute pointer-events-none z-0 anim-float"
        style={{
          right: "-5%",
          top: "60%",
          width: "250px",
          height: "250px",
          opacity: 0.35,
        }}
      >
        <Image src="/img/26/2026_element5.png" alt="" fill className="object-contain" />
      </div>

      {/* Left bottom dots (element6) - drift animation */}
      <div
        className="absolute pointer-events-none z-0 anim-drift"
        style={{
          left: "5%",
          bottom: "10%",
          width: "180px",
          height: "180px",
          opacity: 0.25,
        }}
      >
        <Image src="/img/26/2026_element6.png" alt="" fill className="object-contain" />
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <Heading
          text="TANGGAL PENTING"
          textColor={
            currentWebsite?.attributes.palet_warna.data.attributes.text_color
          }
          bgColor={
            currentWebsite?.attributes.palet_warna.data.attributes.highlight_color
          }
        />
        
        {/* Vertical Zigzag Timeline Container - Constrained Width */}
        <div className="mt-8 md:mt-12 relative w-full pb-4 max-w-5xl mx-auto">
          {/* Main Axis Line (Center on desktop, left on mobile) */}
          <div
            className="absolute top-0 bottom-0 left-[28px] md:left-1/2 md:-translate-x-1/2 w-1 rounded-full z-0 opacity-60"
            style={{ backgroundColor: currentWebsite?.attributes.palet_warna.data.attributes.highlight_color || '#f79039' }}
          ></div>
          
          <div className="flex flex-col relative z-10 w-full px-4 md:px-0">
            {allTimelineItems.map(
              (timelineItem: TimelineItemData, index: number) => (
                <TimelineItem
                  key={timelineItem.id}
                  date={timelineItem.tanggal}
                  desc={timelineItem.judul}
                  index={index}
                  note={timelineItem.note}
                  textColor={currentWebsite?.attributes.palet_warna.data.attributes.text_color}
                  highlightColor={currentWebsite?.attributes.palet_warna.data.attributes.highlight_color}
                />
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
