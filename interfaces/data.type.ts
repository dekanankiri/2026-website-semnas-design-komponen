export interface PaletWarnaData {
    id: number;
    attributes: {
        nama: string;
        text_color: string;
        background_color: string;
        highlight_color: string;
        button_color: string;
        button_hover_color: string;
        tab_color: string;
        tab_active_color: string;
        tab_hover_color: string;
        border_color: string;
        card_color: string;
        card_highlight_color: string;
    };
}

export interface PaletWarna {
    data: PaletWarnaData;
}

export interface SectionAttribute {
    id: number;
    attributes: {
        id_section: string;
        is_shown: boolean;
    };
}

export interface BerandaSectionData {
    data: SectionAttribute[];
}

export interface MediaFormat {
    ext: string;
    url: string;
    hash: string;
    mime: string;
    name: string;
    path: string | null;
    size: number;
    width: number;
    height: number;
}

export interface MediaAttributes {
    name: string;
    alternativeText: string | null;
    caption: string | null;
    width: number;
    height: number;
    formats: {
        thumbnail?: MediaFormat;
        small?: MediaFormat;
        medium?: MediaFormat;
        large?: MediaFormat;
    };
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl: string | null;
    provider: string;
    provider_metadata: any | null;
    createdAt: string;
    updatedAt: string;
}

export interface Media {
    data: {
        id: number;
        attributes: MediaAttributes;
    } | null;
}

export interface WebsiteAttributes {
    tahun: string;
    is_active: boolean;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    is_main: boolean;
    palet_warna: PaletWarna;
    tanggal_release: Date;
    tanggal_batas_submit_paper: Date;
    beranda_sections: BerandaSectionData;
    logo: Media;
}

export interface Website {
    id: number;
    attributes: WebsiteAttributes;
}

export interface SubMenuType {
    id: number;
    attributes: {
        nama: string;
        href: string;
        is_active: boolean;
        description?: string;
        tahun_aktif?: string[]; // Array of string atau number
    };
}

export interface NavItemType {
    id: number;
    attributes: {
        nama: string;
        href: string;
        is_active: boolean;
        is_parent: boolean;
        tahun_aktif?: string[];
        sub_menus: {
            data: SubMenuType[];
        };
    };
}

export interface PathType {
    id: number;
    attributes: {
        href?: string;
    };
}

export interface PageProps {
    website: Website;
    navData: NavItemType[];
}
