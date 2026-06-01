import React, { FC } from "react";
import Layout from "../Layout";
import Hero from "../Hero/Hero";
import Timeline from "../Timeline/Timeline";
import Support from "../Support/Support";
import Events from "../Events/Events";
import { useWebsite } from "@/contexts/WebsiteContext";
import { TimelineDataResponse } from "@/interfaces/timeline-interface";
import { SpeakersData } from "@/interfaces/speaker-interface";
import Speaker from "../Speaker/Speaker";
import { EventData } from "@/interfaces";
import { HeroData } from "@/interfaces/hero-interface";

interface BerandaProps {
  data: TimelineDataResponse;
  speakers?: SpeakersData;
  events: EventData;
  heroData: HeroData[];
}

const Beranda: FC<BerandaProps> = ({ data, speakers, events, heroData }) => {
  const { currentWebsite } = useWebsite();

  return (
    currentWebsite && (
      <Layout
        title="BERANDA"
        bgColor={
          currentWebsite.attributes.palet_warna.data.attributes.background_color
        }
        textColor={
          currentWebsite.attributes.palet_warna.data.attributes.text_color
        }
        hoverColor={
          currentWebsite.attributes.palet_warna.data.attributes.highlight_color
        }
        borderColor={
          currentWebsite.attributes.palet_warna.data.attributes.border_color
        }
      >
        {currentWebsite.attributes.beranda_sections.data[0].attributes
          .is_shown && (
            <Hero
              year={currentWebsite.attributes.tahun}
              heroData={heroData && heroData.length > 0 ? heroData[0] : undefined}
            />
          )}

        {currentWebsite.attributes.beranda_sections.data[1].attributes
          .is_shown && (
            <Events
              textColor={
                currentWebsite.attributes.palet_warna.data.attributes.text_color
              }
              hoverColor={
                currentWebsite.attributes.palet_warna.data.attributes
                  .highlight_color
              }
              cardColor={
                currentWebsite.attributes.palet_warna.data.attributes.card_color
              }
              cardHighlight={
                currentWebsite.attributes.palet_warna.data.attributes
                  .card_highlight_color
              }
              events={events}
            />
          )}

        {currentWebsite.attributes.beranda_sections.data[3].attributes
          .is_shown && <Timeline TimelineData={data.data} />}

        {speakers?.attributes?.is_active && speakers && (
          <Speaker
            invited={speakers.attributes.invited_speaker}
            keynote={speakers.attributes.keynote_speaker}
            moderator={speakers.attributes.moderator}
          />
        )}

        {currentWebsite.attributes.beranda_sections.data[4].attributes
          .is_shown && (
            <Support
              borderColor={
                currentWebsite.attributes.palet_warna.data.attributes.border_color
              }
              textColor={
                currentWebsite.attributes.palet_warna.data.attributes.text_color
              }
              hoverColor={
                currentWebsite.attributes.palet_warna.data.attributes
                  .highlight_color
              }
            />
          )}
      </Layout>
    )
  );
};

export default Beranda;
