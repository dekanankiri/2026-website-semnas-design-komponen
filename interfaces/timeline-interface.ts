export interface TimelineItemData {
  id: number;
  judul: string;
  note?: string;
  tanggal: string;
}

export interface TimelineData {
  id: number;
  attributes: {
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    website_id: string;
    timeline: TimelineItemData[];
  };
}

export interface TimelineDataResponse {
  data: TimelineData[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}