import { CallForPaperData } from "./call-for-paper-interface";
import { NavItemType, Website } from "./data.type";
import { DokumentasiData } from "./dokumentasi-interface";
import { EventData } from "./event-interface";
import { SeksiData } from "./panitia-interface";
import { JadwalKegiatan, SeminarPanelData } from "./seminar-panel-interface";
import { SpeakersData } from "./speaker-interface";
import { TimelineDataResponse } from "./timeline-interface";
import { FaqResponse } from "./faq-interface";
import { HeroData } from "@/interfaces/hero-interface";

export interface BerandaTimelineProps {
  website: Website;
  navData: NavItemType[];
  data: TimelineDataResponse;
  speakersData: SpeakersData;
  events: EventData;
  heroData: HeroData[];
}

export interface CallForPaperProps {
  website: Website;
  navData: NavItemType[];
  data: CallForPaperData;
}

export interface PanitiaProps {
  website: Website;
  navData: NavItemType[];
  data: SeksiData;
}

export interface SeminarPanelProps {
  website: Website;
  navData: NavItemType[];
  data: SeminarPanelData;
  jadwalKegiatan: JadwalKegiatan[];
}

export interface DokumentasiPageProps {
  website: Website;
  navData: NavItemType[];
  data: DokumentasiData;
}

export interface FaqProps {
  website: Website;
  navData: NavItemType[];
  faqData: FaqResponse;
}
