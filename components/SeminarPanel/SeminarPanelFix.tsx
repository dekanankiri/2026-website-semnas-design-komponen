import { useState } from "react";
import Link from "next/link";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ScheduleIcon from "@mui/icons-material/Schedule";
import VideocamIcon from "@mui/icons-material/Videocam";
import YouTubeIcon from "@mui/icons-material/YouTube";
import Globe from "@/components/Globe/Globe";
import MixRoundSquare from "@/components/Rounds/MixRoundSquare";
import Rounds from "@/components/Rounds/Rounds";
import { JadwalKegiatan, SeminarPanelData } from "@/interfaces";
import { PaletWarnaData } from "@/interfaces/data.type";
import JadwalKegiatanTable from "@/components/Seminar/jadwalKegiatanTable";
import TabsButtonGroup, {
  TabButtonProps,
} from "@/components/Tabs/TabsButtonGroup";
import TabelKegiatan from "./TabelKegiatan";
import { useWebsite } from "@/contexts/WebsiteContext";

interface SeminarPanelFixProps {
  seminarPanelData: SeminarPanelData;
  jadwalKegiatanData: JadwalKegiatan[];
  palet: PaletWarnaData;
}

export default function SeminarPanelFix({
  seminarPanelData,
  jadwalKegiatanData,
  palet,
}: SeminarPanelFixProps) {
  const { currentWebsite } = useWebsite();

  const [activeTabId, setActiveTabId] = useState("tema-tab");

  if (!seminarPanelData) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center">
        <p className="text-center text-lg">Data seminar panel belum tersedia.</p>
      </div>
    );
  }

  const tabsButton: TabButtonProps[] = [
    {
      id: "tema-tab",
      title: "SUSUNAN ACARA",
    },
    {
      id: "pedoman-tab",
      title: "PEDOMAN PESERTA",
    },
    {
      id: "registrasi-tab",
      title: "JADWAL PRESENTASI",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <div className="cfp-container min-h-[85vh] relative overflow-hidden">
        <div className="cfp-preface">
          <h1 className="uppercase font-extrabold text-2xl text-center md:text-4xl mb-4 md:mb-8">
            Seminar Panel
            <span
              className="block"
              style={{ color: palet.attributes.highlight_color }}
            >
              {" "}
              dan Paralel
            </span>
          </h1>
          <table>
            <tbody>
              <tr
                className="border-b border-collapse lg:border-none"
                style={{ borderColor: palet.attributes.border_color }}
              >
                <td>
                  <CalendarMonthIcon className="mr-3" />
                </td>
                <td>
                  <p className="mt-1">{seminarPanelData.attributes.tanggal}</p>
                </td>
              </tr>
              <tr
                className="border-b border-collapse lg:border-none"
                style={{ borderColor: palet.attributes.border_color }}
              >
                <td>
                  <ScheduleIcon className="mr-3" />
                </td>
                <td>
                  <p>
                    Seminar Panel :{" "}
                    <span
                      className="font-semibold"
                      style={{
                        color: palet.attributes.highlight_color,
                      }}
                    >
                      {seminarPanelData?.attributes.waktu_seminar_panel}
                    </span>
                  </p>
                </td>
              </tr>
              <tr
                className="border-b border-collapse lg:border-none"
                style={{ borderColor: palet.attributes.border_color }}
              >
                <td>
                  <ScheduleIcon className="mr-3" />
                </td>
                <td>
                  <p>
                    Seminar Paralel :{" "}
                    <span
                      className="font-semibold"
                      style={{
                        color: palet.attributes.highlight_color,
                      }}
                    >
                      {seminarPanelData?.attributes.waktu_seminar_paralel}
                    </span>
                  </p>
                </td>
              </tr>
              <tr
                className="border-b border-collapse lg:border-none"
                style={{ borderColor: palet.attributes.border_color }}
              >
                <td>
                  <VideocamIcon className="mr-3" />
                </td>
                <td>
                  <p>
                    Zoom sesi panel dikirimkan melalui{" "}
                    <span
                      className="font-semibold"
                      style={{
                        color: palet.attributes.highlight_color,
                      }}
                    >
                      email
                    </span>{" "}
                    setelah mendaftar
                  </p>
                </td>
              </tr>
              <tr
                className="border-b border-collapse lg:border-none"
                style={{ borderColor: palet.attributes.border_color }}
              >
                <td>
                  <VideocamIcon className="mr-3" />
                </td>
                <td>
                  <p>
                    Zoom sesi paralel terdapat pada bagian{" "}
                    <span
                      className="font-semibold"
                      style={{
                        color: palet.attributes.highlight_color,
                      }}
                    >
                      Jadwal Presentasi
                    </span>
                  </p>
                </td>
              </tr>
              <tr
                className="border-b border-collapse lg:border-none"
                style={{ borderColor: palet.attributes.border_color }}
              >
                <td>
                  <YouTubeIcon className="mr-3" />
                </td>
                <td className="text-[15px] lg:text-base">
                  Youtube : &nbsp;
                  <Link
                    href={seminarPanelData?.attributes.link_youtube || ""}
                    target="_blank"
                    className="font-semibold"
                    style={{
                      color: palet.attributes.highlight_color,
                    }}
                  >
                    Link Youtube SEMNAS
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <TabsButtonGroup
          button={tabsButton}
          id="call-for-paper-tabs"
          backgroundColor={palet.attributes.background_color}
          borderColor={palet.attributes.border_color}
          hoverColor={palet.attributes.highlight_color}
          textColor={palet.attributes.text_color}
          role="tablist"
          activeId={activeTabId}
          tabActiveColor={palet.attributes.tab_active_color}
          setActiveId={setActiveTabId}
          tabColor={palet.attributes.tab_color}
        />

        <div id="tabContentExample" className="rounded-b-lg cfp-body">
          {activeTabId == "tema-tab" ? (
            <div
              className="p-4 border-2"
              style={{ borderColor: palet.attributes.border_color }}
              id="tema-body"
              role="tabpanel"
              aria-labelledby="tema-tab"
            >
              <TabelKegiatan
                bgColor={palet.attributes.text_color}
                headerColor={palet.attributes.button_color}
                textColor={palet.attributes.background_color}
                headerTextColor={palet.attributes.text_color}
                susunanAcara={seminarPanelData?.attributes.susunan_acara || []}
              />
            </div>
          ) : activeTabId == "pedoman-tab" ? (
            <div
              className="p-4 border-2"
              style={{ borderColor: palet.attributes.border_color }}
              id="pedoman-body"
              role="tabpanel"
              aria-labelledby="pedoman-tab"
            >
              <p className="text-md text-base mb-3 text-left xs:text-justify">
                Buku Pedoman Peserta Seminar Panel dan Paralel dapat diunduh
                pada tombol berikut : &nbsp;
              </p>
              <div className="flex">
                <a
                  type="button"
                  href={
                    seminarPanelData?.attributes.pedoman_peserta.link_bukped
                  }
                  target="_blank"
                  className="p-3 text-sm lg:text-lg transition duration-300"
                  style={{
                    backgroundColor: palet.attributes.button_color,
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor =
                      palet.attributes.button_hover_color || "";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      palet.attributes.button_color || "";
                  }}
                >
                  Unduh Buku Pedoman Final (PDF)
                </a>
              </div>
              <br />
              <p className="text-md text-base mb-3 text-left xs:text-justify">
                <i>Virtual Background</i> dapat diunduh pada tombol berikut :
                &nbsp;
              </p>
              <div className="flex">
                <a
                  type="button"
                  href={seminarPanelData?.attributes.pedoman_peserta.link_vb}
                  target="_blank"
                  className="p-3 text-sm lg:text-lg transition duration-300"
                  style={{
                    backgroundColor: palet.attributes.button_color,
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor =
                      palet.attributes.button_hover_color || "";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      palet.attributes.button_color || "";
                  }}
                >
                  Unduh <i>Virtual Background</i>
                </a>
              </div>
            </div>
          ) : (
            <div
              className="p-4 border-2 relative z-10"
              style={{ borderColor: palet.attributes.border_color }}
              id="registrasi-body"
              role="tabpanel"
              aria-labelledby="registrasi-tab"
            >
              <JadwalKegiatanTable jadwalKegiatanData={jadwalKegiatanData} />
            </div>
          )}
        </div>
        <div
          className="my-5 rounded-lg p-4 block"
          style={{ backgroundColor: palet.attributes.text_color }}
        >
          <p
            className="text-xl mb-3 font-bold"
            style={{ color: palet.attributes.background_color }}
          >
            No-Show Policy
          </p>
          <p className="" style={{ color: palet.attributes.background_color }}>
            Makalah yang tidak dipresentasikan, tidak dimasukkan dalam Prosiding
            Seminar Nasional{" "}
            <i>Official Statistics {currentWebsite?.attributes.tahun}</i>
          </p>
        </div>
      </div>

      <div className="absolute z-0 w-[80vw] max-w-[600px] -top-32 -right-32 md:-top-80 md:-right-80">
        <Globe />
      </div>
      <div className="absolute z-0 top-96 right-[5%] hidden md:block">
        <Rounds />
      </div>
      <div className="absolute z-0 hidden md:block top-0 left-0 xl:top-24">
        <MixRoundSquare />
      </div>
    </div>
  );
}
