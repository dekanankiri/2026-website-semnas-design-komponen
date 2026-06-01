import { Image } from "./speaker-interface";

export interface KegiatanAttributes {
  id: number;
  nama: string;
  tanggal: string;
  is_active: boolean;
  url: string;
  url_target: string;
  gambar: Image;
}

export interface EventData {
  id: number;
  attributes: {
    kegiatan: KegiatanAttributes[];
  };
}
