import { JadwalKegiatan, SeminarPanelData } from "@/interfaces";
import React, { FC } from "react";
import Layout from "../Layout";
import { useWebsite } from "@/contexts/WebsiteContext";
import SeminarPanelFix from "../SeminarPanel/SeminarPanelFix";

interface SeminarPanelProps {
  data: SeminarPanelData;
  jadwalKegiatan: JadwalKegiatan[];
}
const SeminarPanel: FC<SeminarPanelProps> = ({ data, jadwalKegiatan }) => {
  const { currentWebsite } = useWebsite();
  return (
    currentWebsite && (
      <Layout
        title={"SEMINAR PANEL"}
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
        <SeminarPanelFix
          palet={currentWebsite.attributes.palet_warna.data}
          seminarPanelData={data}
          jadwalKegiatanData={jadwalKegiatan}
        />
      </Layout>
    )
  );
};

export default SeminarPanel;
