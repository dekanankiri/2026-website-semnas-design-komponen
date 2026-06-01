import React, { FC, useState } from "react";
import Layout from "../Layout";
import { useWebsite } from "@/contexts/WebsiteContext";
import { CallForPaperData } from "@/interfaces";
import TabsButtonGroup from "../Tabs/TabsButtonGroup";
import TemaTab from "../Tabs/TemaTab";
import PedomanTab from "../Tabs/PedomanTab";
import PendaftaranTab from "../Tabs/PendaftaranTab";
import Globe from "../Globe/Globe";
import MixRoundSquare from "../Rounds/MixRoundSquare";

interface CallForPaperProps {
  data: CallForPaperData;
}

const CallForPaper: FC<CallForPaperProps> = ({ data }) => {
  const { currentWebsite } = useWebsite();

  const tabsButton = [
    {
      id: "tema-tab",
      title: "TEMA MAKALAH",
    },
    {
      id: "pedoman-tab",
      title: "PEDOMAN PENULISAN",
    },
    {
      id: "registrasi-tab",
      title: "PENDAFTARAN MAKALAH",
    },
  ];
  const [activeTabId, setActiveTabId] = useState("tema-tab");

  return (
    currentWebsite && (
      <Layout
        title="CALL FOR PAPER"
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
        <div className="p-8 lg:px-[10%] relative overflow-hidden">
          <div
            className="uppercase font-extrabold text-2xl text-center md:text-4xl mb-4 md:mb-8"
            style={{
              color:
                currentWebsite.attributes.palet_warna.data.attributes
                  .text_color,
            }}
            dangerouslySetInnerHTML={{ __html: data.attributes.judul }}
          ></div>

          <div
            style={{
              color:
                currentWebsite.attributes.palet_warna.data.attributes
                  .text_color,
            }}
            className="text-center md:px-[10%] mb-8 relative z-10"
            dangerouslySetInnerHTML={{ __html: data.attributes.deskripsi }}
          ></div>

          <TabsButtonGroup
            button={tabsButton}
            id="call-for-paper-tabs"
            backgroundColor={
              currentWebsite.attributes.palet_warna.data.attributes
                .background_color
            }
            borderColor={
              currentWebsite.attributes.palet_warna.data.attributes.border_color
            }
            hoverColor={
              currentWebsite.attributes.palet_warna.data.attributes
                .highlight_color
            }
            textColor={
              currentWebsite.attributes.palet_warna.data.attributes.text_color
            }
            role="tablist"
            activeId={activeTabId}
            tabActiveColor={
              currentWebsite.attributes.palet_warna.data.attributes
                .tab_active_color
            }
            setActiveId={setActiveTabId}
            tabColor={
              currentWebsite.attributes.palet_warna.data.attributes.tab_color
            }
          />

          <div
            id="tabContentExample"
            className="rounded-b-lg md:rounded-tr-lg border relative z-10"
            style={{
              borderColor:
                currentWebsite.attributes.palet_warna.data.attributes
                  .border_color,
            }}
          >
            {activeTabId == tabsButton[0].id ? (
              <TemaTab
                tema={data.attributes.tema.data.attributes.tema}
                description={data.attributes.tema.data.attributes.deskripsi}
                subTema={data.attributes.tema.data.attributes.sub_tema}
                bgColor={
                  currentWebsite.attributes.palet_warna.data.attributes
                    .highlight_color
                }
                textColor={
                  currentWebsite.attributes.palet_warna.data.attributes
                    .text_color
                }
              />
            ) : activeTabId == tabsButton[1].id ? (
              <PedomanTab
                textColor={
                  currentWebsite.attributes.palet_warna.data.attributes
                    .text_color
                }
                content={
                  data.attributes.pedoman_penulisan.data.attributes.pedoman
                }
              />
            ) : (
              <PendaftaranTab
                content={
                  data.attributes.pendaftaran_makalah.data.attributes
                    .pendaftaran
                }
                textColor={
                  currentWebsite.attributes.palet_warna.data.attributes
                    .text_color
                }
              />
            )}
          </div>
          <div className="absolute z-0 w-[80vw] max-w-[600px] -top-32 -right-32 md:-top-80 md:-right-80">
            <Globe />
          </div>
          <div className="absolute hidden md:block top-0 left-0 xl:top-24">
            <MixRoundSquare />
          </div>
        </div>
      </Layout>
    )
  );
};

export default CallForPaper;
