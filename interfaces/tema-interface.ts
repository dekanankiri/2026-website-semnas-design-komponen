import { StrapiTextBlock } from "./strapi-interface";

export interface TemaAttributes {
  tema: string;
  sub_tema: string;
  deskripsi: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface TemaData {
  id: number;
  attributes: TemaAttributes;
}

export interface TemaId {
  data: TemaData;
}
