export interface FaqItemContent {
  type: string;
  children: {
    text: string;
    type: string;
  }[];
}

export interface FaqItem {
  id: number;
  question: string;
  answer: FaqItemContent[];
  isHtml: boolean;
}

export interface FaqData {
  id: number;
  attributes: {
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    faq: FaqItem[];
  };
}

export interface FaqResponse {
  data: FaqData[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
