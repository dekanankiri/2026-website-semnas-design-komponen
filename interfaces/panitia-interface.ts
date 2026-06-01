import { StrapiMeta, StrapiTextBlock } from "./strapi-interface";

export interface SeksiComponent {
  id: number;
  __component: string;
  nama?: StrapiTextBlock[];
  nama_seksi?: string;
  koordinator?: StrapiTextBlock[];
  anggota?: StrapiTextBlock[];
}

export interface SeksiAttribute {
  nama: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  susunan_panitia: SeksiComponent[];
}

export interface SeksiData {
  id: number;
  attributes: SeksiAttribute;
}

export interface SeksiStrapiResponse {
  data: SeksiData[];
  meta: StrapiMeta;
}
