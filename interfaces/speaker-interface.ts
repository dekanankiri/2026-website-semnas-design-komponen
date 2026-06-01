import { StrapiMeta } from "./strapi-interface";

export interface ImageAttribute {
  name: string;
  alternativeText?: string;
  caption?: string;
  width?: string;
  height?: string;
  formats?: string;
  hash?: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl?: string;
  provider?: string;
  provider_metadata?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ImageData {
  id: number;
  attributes: ImageAttribute;
}

export interface Image {
  data: ImageData;
}

export interface SpeakerPerson {
  id: number;
  nama: string;
  instansi?: string;
  topik?: string;
  gambar: Image;
}

export interface SpeakersAttribute {
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  is_active: boolean;
  keynote_speaker: SpeakerPerson;
  invited_speaker: SpeakerPerson[];
  moderator: SpeakerPerson[];
}

export interface active{
  is_active: boolean;
}

export interface SpeakersData {
  id: number;
  attributes: SpeakersAttribute;
}

export interface Speakers {
  data: SpeakersData[];
  meta: StrapiMeta;
}
