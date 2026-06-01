import { useWebsite } from "@/contexts/WebsiteContext";
import React from "react";
import Layout from "../Layout";
import Heading from "../Typography/Heading";
import CardVideo from "../Card/CardVideo";
import CardDokumentasi from "../Card/CardDokumentasi";
import CardBestPaper from "../Card/CardBestPaper";
import Globe from "../Globe/Globe";
import Square from "../Square";
import MixRoundSquare from "../Rounds/MixRoundSquare";
import { DokumentasiAttribut } from "@/interfaces/dokumentasi-interface";

interface DokumentasiPageCompProps {
  data: DokumentasiAttribut;
}

const Dokumentasi = ({ data }: DokumentasiPageCompProps) => {
  const { currentWebsite } = useWebsite();
  return (
    currentWebsite && (
      <Layout
        title="DOKUMENTASI"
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
        <div className="relative overflow-hidden">
          <CardBestPaper rows={data.best_paper} />
          <div className="p-5">
            <Heading
              text="Video After Movie"
              textColor={
                currentWebsite.attributes.palet_warna.data.attributes.text_color
              }
              bgColor={
                currentWebsite.attributes.palet_warna.data.attributes
                  .highlight_color
              }
            />
            <CardVideo video={data.video} />
          </div>
          <CardDokumentasi
            linkDokumentasi={data.link_dokumentasi}
            linkMateri={data.link_materi_sesi_panel}
            tabColor={
              currentWebsite.attributes.palet_warna.data.attributes.tab_color
            }
            textColor={
              currentWebsite.attributes.palet_warna.data.attributes.text_color
            }
            cardTextColor={
              currentWebsite.attributes.palet_warna.data.attributes
                .card_highlight_color
            }
            bgHeadColor={
              currentWebsite.attributes.palet_warna.data.attributes
                .highlight_color
            }
            cardColor={
              currentWebsite.attributes.palet_warna.data.attributes.card_color
            }
            bgColor={
              currentWebsite.attributes.palet_warna.data.attributes
                .background_color
            }
          />
          <div className="absolute hidden md:block w-[80vw] max-w-[600px] -top-32 -right-32 md:-top-80 md:-right-80">
            <Globe />
          </div>
          <div className="absolute bottom-10 -left-10 w-36 md:w-48">
            <Square />
          </div>
          <div className="absolute bottom-10 -right-10 w-36 md:w-48">
            <Square />
          </div>
          <div className="absolute top-0 left-0 xl:top-24">
            <MixRoundSquare />
          </div>
        </div>
      </Layout>
    )
  );
};

export default Dokumentasi;
