import { NavItemType, Website } from "@/interfaces/data.type";
import { WebsiteID } from "./strapi-interface";

export interface Penulis {
  id: number;
  nama_penulis: string;
}

export interface Artikel {
  id: number;
  submission_id: string;
  judul_artikel: string;
  penulis: Penulis[];
}

export interface JadwalKegiatanAttributes {
  subtema: string;
  kode_ruang: string;
  moderator: string;
  is_online: boolean;
  tautan: string;
  artikel: Artikel[];
}

export interface JadwalKegiatan {
  id: number;
  attributes: JadwalKegiatanAttributes;
}


export interface JadwalKegiatanProps {
  website: Website;
  navData: NavItemType[];
  data: JadwalKegiatan[];
}

export interface SusunanAcara {
  id: number;
  waktu: string;
  durasi: number;
  kegiatan: string;
}

export interface PedomanPeserta {
  id: number;
  link_bukped: string;
  link_vb: string;
}

export interface SeminarPanelData {
  id: number;
  attributes: {
    tanggal: string;
    waktu_seminar_panel: string;
    waktu_seminar_paralel: string;
    panel_zoom: string;
    paralel_zoom: string;
    link_youtube: string;
    susunan_acara: SusunanAcara[];
    pedoman_peserta: PedomanPeserta;
  };
}

export interface SeminarPanelFixProps {
  seminarPanel: SeminarPanelData[];
}

export interface SeminarPanelResponse {
  data: SeminarPanelData[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}