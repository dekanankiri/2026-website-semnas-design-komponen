import { Penulis } from "./seminar-panel-interface";
import { StrapiMeta } from "./strapi-interface";

export interface ArtikelBestPaper {
  id: number;
  submission_id: string;
  judul_artikel: string;
  link_artikel: string;
  penulis: string;
}

export interface BestPaper {
  id: number;
  subtema: string;
  artikel: ArtikelBestPaper[];
}

export interface Video {
  id: number;
  judul: string;
  link: string;
}

export interface DokumentasiAttribut {
  video: Video[];
  link_dokumentasi: string;
  link_materi_sesi_panel: string;
  best_paper: BestPaper[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface DokumentasiData {
  id: number;
  attributes: DokumentasiAttribut;
}

export interface DokumentasiResponse {
  data: DokumentasiData;
  meta: StrapiMeta;
}
