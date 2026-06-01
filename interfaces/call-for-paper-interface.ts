import { StrapiMeta, StrapiTextBlock, WebsiteID } from "./strapi-interface";
import { TemaId } from "./tema-interface";

export interface PedomanAttributes {
  pedoman: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface PedomanData {
  id: number;
  attributes: PedomanAttributes;
}

export interface PedomanPenulisan {
  data: PedomanData;
}

export interface PendaftaranAttributes {
  pendaftaran: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface PendaftaranData {
  id: number;
  attributes: PendaftaranAttributes;
}

export interface PendaftaranMakalah {
  data: PendaftaranData;
}

export interface CallForPaperAttributes {
  deskripsi: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  judul: string;
  background_color: string;
  text_color: string;
  hover_color: string;
  active_color: string;
  description_align: string;
  title_align: string;
  website_id: WebsiteID;
  tema: TemaId;
  pedoman_penulisan: PedomanPenulisan;
  pendaftaran_makalah: PendaftaranMakalah;
}

export interface CallForPaperData {
  id: number;
  attributes: CallForPaperAttributes;
}

export interface CallForPaperStrapiResponse {
  data: CallForPaperData[];
  meta: StrapiMeta;
}
