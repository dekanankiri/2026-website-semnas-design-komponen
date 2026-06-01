import { useWebsite } from "@/contexts/WebsiteContext";
import React, { FC } from "react";
import Layout from "../Layout";
import { SeksiData } from "@/interfaces";
import PanitiaKomponen from "../Panitia/PanitiaKomponen";

interface PanitiaProps {
  data: SeksiData;
}

const Panitia: FC<PanitiaProps> = ({ data }) => {
  const { currentWebsite } = useWebsite();
  return (
    currentWebsite && (
      <Layout
        title="PANITIA"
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
        <PanitiaKomponen
          data={data}
          palet={currentWebsite.attributes.palet_warna.data}
        />
      </Layout>
    )
  );
};

export default Panitia;
