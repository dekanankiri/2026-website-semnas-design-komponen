export interface HeroAttributes {
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  title: string;
  subtitle: string;
  website_id: {
    data: {
      id: number;
      attributes: {
        tahun: string;
        is_active: boolean;
        createdAt: string;
        updatedAt: string;
        publishedAt: string;
        status: string;
        is_main: boolean;
        tanggal_release: string;
        tanggal_batas_submit_paper: string | null;
        is_mainDev: boolean;
      };
    };
  };
}

export interface HeroData {
  id: number;
  attributes: HeroAttributes;
}

export interface HeroResponse {
  data: HeroData[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
