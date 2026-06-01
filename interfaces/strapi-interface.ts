export interface WebsiteAttributes {
  tahun: number;
  is_active: boolean;
  is_main: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  status: string;
}

export interface WebsiteData {
  id: number;
  attributes: WebsiteAttributes;
}

export interface StrapiMetaPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface StrapiTextBlockItemList {
  type: string;
  text: string;
}

export interface StrapiTextBlockItem {
  text?: string;
  type: string;
  format?: string;
  code?: boolean;
  italic?: boolean;
  bold?: boolean;
  underlined?: boolean;
  url?: string;
  strikethrough?: boolean;
  children?: StrapiTextBlockItemList[];
}

export interface StrapiTextBlock {
  type: string;
  format?: string;
  url?: string;
  children?: StrapiTextBlockItem[];
  indentLevel?: number
}

export interface StrapiMeta {
  pagination: StrapiMetaPagination;
}

export interface WebsiteID {
  data: WebsiteData;
}

export interface StrapiResponse {
  data: WebsiteData[];
  meta: StrapiMeta;
}
